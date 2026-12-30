import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import './chart.tsx';
import { samples } from './chart.samples.ts';

const SERIES = [
  { key: 'a', label: 'Alpha' },
  { key: 'b', label: 'Beta' },
];
const DAYS = ['2026-10-01', '2026-10-02', '2026-10-03'];
const SIZE: [number, number] = [600, 300];
const BAR = '.cf-chart__bar';
const draw = async (settings: object, size = SIZE): Promise<ShadowRoot> => drawn('cf-chart', settings, size);
const textsIn = (root: ParentNode, selector: string): (string | null)[] => [...root.querySelectorAll(selector)].map((one) => one.textContent);
const valuesOf = (root: ParentNode): (string | null)[] => textsIn(root, '.cf-chart-axis__value');
const classesOf = (root: ParentNode, selector: string): (string | null)[] =>
  [...root.querySelectorAll(selector)].map((one) => one.getAttribute('class'));
const pathOf = (root: ParentNode, selector: string): string => root.querySelector(selector)?.getAttribute('d') ?? '';

describe('chart', () => {
  it('renders cf-chart with its defaults', async () => {
    const host = await mount('<cf-chart></cf-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples.filter(({ settings }) => settings?.['display'] !== 'spark' && settings?.['type'] !== 'line'));
});

describe('the bars of a chart', () => {
  // The last bar is the only one that rises above the line at 40.
  const EIGHT = ['North', 'South', 'East', 'West', 'Center', 'Coast', 'Hills', 'Plains'].map((label, i) => ({ label, value: i === 7 ? 48 : 30 }));

  it('show the value of the highest bar only when there are more than six and labels is auto', async () => {
    expect(valuesOf(await drawChart('cf-chart', { data: EIGHT }))).toEqual(['48']);
  });

  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('have the box of a note where it lies over none of them', async () => {
    const root = await drawChart('cf-chart', {
      data: EIGHT.map((one) => ({ ...one, value: 48 })),
      annotations: [{ at: 'Plains', text: 'Data backfill' }],
    });
    expect(barsUnder(noteBox(root), barBoxes(root, BAR))).toEqual([]);
  });

  it('have the box of a note at least the label gap from a reference line', async () => {
    const root = await drawChart('cf-chart', {
      data: EIGHT,
      references: [{ value: 40, label: 'Weekly target' }],
      annotations: [{ at: 'Plains', text: 'Data backfill' }],
    });
    const line = Number(root.querySelector('.cf-reference-line__line')?.getAttribute('y1'));
    const box = noteBox(root);
    expect(Math.min(Math.abs(box.y0 - line), Math.abs(box.y1 - line))).toBeGreaterThanOrEqual(6);
    expect(box.y0 < line && line < box.y1).toBe(false);
  });

  it('end the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('cf-chart', { data: EIGHT, references: [{ value: 40, label: 'Weekly target' }] });
    expect(referenceLabelEnd(root)).toBeLessThan(barBoxes(root, BAR).at(-1)?.x0 ?? Number.NaN);
  });

  it('have the label of a reference line in two lines where it fits between two bars only so', async () => {
    const data = [48, 2, 48].map((value, i) => ({ label: `Week ${i + 1}`, value }));
    const references = [{ value: 30, label: 'Target for the week of the first release' }];
    const root = await drawChart('cf-chart', { data, labels: 'none', references }, 400);
    expect(textsIn(root, '.cf-reference-line__label tspan')).toEqual(['Target for the week of', 'the first release, 30']);
  });

  it('take one color above zero and another below it with color sign, and show the sign of each value', async () => {
    const data = [10, 0, -5].map((value, i) => ({ label: `M${i}`, value }));
    const root = await draw({ data, color: 'sign', labels: 'all' });
    expect(classesOf(root, `${BAR}:not([d=""])`)).toEqual(['cf-chart__bar cf-chart--positive', 'cf-chart__bar cf-chart--negative']);
    expect(valuesOf(root)).toEqual(['+10', '0', '-5']);
    expect(root.querySelector('.cf-legend')).toBeNull();
  });

  it('are quiet but for the last one with emphasizeLast', async () => {
    const root = await draw({ data: EIGHT.slice(0, 3), emphasizeLast: true });
    expect(classesOf(root, BAR).map((one) => one?.includes('--muted'))).toEqual([true, true, false]);
  });
});

const GROUPS = [
  { label: 'One', values: { a: 10, b: 5 } },
  { label: 'Two', values: { a: 0, b: -4 } },
  { label: 'Three', values: { a: 20 } },
];
const STACKS = [
  { label: 'One', values: { a: 10, b: 5 } },
  { label: 'Two', values: { a: null, b: 0 } },
  { label: 'Three', values: { a: 20, b: 0 } },
];

describe('the reading of a chart', () => {
  it('names each series of a category, and tells the page once for each move', async () => {
    const host = await mountElement('cf-chart', { series: SERIES, data: GROUPS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['One: Alpha 10, Beta 5', 'Two: Alpha 0, Beta -4', 'Three: Alpha 20, Beta No data']);
    expect(indexesOf(told)).toEqual([0, 1, 2]);
  });

  it('names the parts of a stack and their total, in the reading, the table and the event', async () => {
    const host = await mountElement('cf-chart', { series: SERIES, data: STACKS, stacked: true });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['One: Alpha 10, Beta 5. Total 15', 'Two: Alpha No data, Beta 0. Total 0']);
    expect(textsOf(host, 'tbody tr')).toEqual(['One10515', 'TwoNo data00', 'Three20020']);
    expect(told).toEqual([
      { index: 0, label: 'One', value: 15, values: { a: 10, b: 5 } },
      { index: 1, label: 'Two', value: 0, values: { a: null, b: 0 } },
    ]);
  });

  it('is put away by Escape, and a second Escape is left for the dialog around the chart', async () => {
    const host = await mountElement('cf-chart', { data: GROUPS, series: SERIES });
    const plot = inside(host, '[part="plot"]');
    const prevented: boolean[] = [];
    host.addEventListener('keydown', (event) => prevented.push(event.defaultPrevented));
    await press(plot, 'Home');
    await press(plot, 'Escape');
    expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    await press(plot, 'Escape');
    expect(prevented).toEqual([true, true, false]);
  });

  it('writes a label that is a day as a date, and tells the page the label of the data', async () => {
    const host = await mountElement('cf-chart', { data: [{ label: '2026-10-01', value: 3 }] });
    const { texts, told } = await readKeys(host, ['ArrowRight']);
    expect(texts).toEqual(['Thu, Oct 1, 2026: 3']);
    expect(told).toEqual([{ index: 0, label: '2026-10-01', value: 3 }]);
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Value']);
  });

  it('puts the largest first with sort value, by the total of the series', async () => {
    const host = await mountElement('cf-chart', { series: SERIES, data: STACKS, stacked: true, sort: 'value' });
    expect(textsOf(host, 'tbody th')).toEqual(['Three', 'One', 'Two']);
  });
});

describe.each(['vertical', 'horizontal'] as const)('the bars of a %s chart', (orientation) => {
  const length = orientation === 'vertical' ? 'height' : 'width';

  it('are as long as their values, on both sides of zero, with none for a zero or a missing value', async () => {
    const [a1, b1, a2, b2, a3, ...more] = boxesOf(await draw({ orientation, series: SERIES, data: GROUPS }), BAR);
    expect(a1?.[length]).toBeCloseTo(2 * (b1?.[length] ?? 0), 3);
    expect(a3?.[length]).toBeCloseTo(2 * (a1?.[length] ?? 0), 3);
    expect(b2?.[length]).toBeCloseTo(((b1?.[length] ?? 0) * 4) / 5, 3);
    expect(orientation === 'vertical' ? b2?.y0 : b2?.x1).toBeCloseTo((orientation === 'vertical' ? a1?.y1 : a1?.x0) ?? 0, 3);
    expect([a2, more]).toEqual([null, []]);
  });

  it('stand one on the other with stacked, and only the total shows at the end', async () => {
    const root = await draw({ orientation, series: SERIES, data: STACKS, stacked: true });
    const [a1, b1] = boxesOf(root, BAR);
    const gap = orientation === 'vertical' ? (a1?.y0 ?? 0) - (b1?.y1 ?? 0) : (b1?.x0 ?? 0) - (a1?.x1 ?? 0);
    expect(gap).toBeCloseTo(2, 3);
    expect(valuesOf(root)).toEqual(['15', '0', '20']);
  });

  it('show every value with labels all, and none with labels none', async () => {
    expect(valuesOf(await draw({ orientation, series: SERIES, data: GROUPS, labels: 'all' }))).toEqual(['10', '5', '0', '-4', '20']);
    expect(valuesOf(await draw({ orientation, series: SERIES, data: GROUPS, labels: 'none' }))).toEqual([]);
  });

  it('are crossed by a reference line at its value', async () => {
    const root = await draw({ orientation, series: SERIES, data: GROUPS, references: [{ value: 20, label: 'Goal' }] });
    const line = root.querySelector('.cf-reference-line__line');
    const longest = boxesOf(root, BAR).at(-1);
    const [at, end] = orientation === 'vertical' ? [line?.getAttribute('y1'), longest?.y0] : [line?.getAttribute('x1'), longest?.x1];
    expect(Math.abs(Number(at) - (end ?? 0))).toBeLessThanOrEqual(1);
    expect(root.querySelector('.cf-reference-line__label')?.textContent).toBe('Goal, 20');
  });
});

describe('the names of a chart', () => {
  it('break into lines around the middle of a lying bar', async () => {
    const data = [
      { label: 'One', value: 1 },
      { label: 'Regional containers received on weekdays', value: 2 },
    ];
    const root = await draw({ orientation: 'horizontal', data }, [360, 300]);
    expect([...root.querySelectorAll('tspan')].map((line) => line.getAttribute('dy'))).toEqual(['0.32em', '-0.28em', '1.2em']);
  });

  it('leave some days out under many upright bars', async () => {
    const data = Array.from({ length: 30 }, (_, i) => ({ label: `2026-10-${String(i + 1).padStart(2, '0')}`, value: i }));
    const names = textsIn(await draw({ data }), '.cf-chart-axis__category');
    expect(names[0]).toBe('Oct 1');
    expect(names.length).toBeLessThan(15);
  });

  it('are written as they are when they are not days', async () => {
    const data = ['Mon', 'Tue', 'Wed'].map((label, i) => ({ label, values: { a: 10 + i } }));
    const root = await drawChart('cf-chart', { type: 'line', data, series: [{ key: 'a', label: 'A' }] }, 600);
    expect(textsIn(root, '.cf-chart-axis__category')).toEqual(['Mon', 'Tue', 'Wed']);
    expect(textsIn(root, 'table th')).toEqual(['Category', 'A', 'Mon', 'Tue', 'Wed']);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the parts of a lying stack', () => {
  it('have the class of the series of their fill', async () => {
    const data = [{ label: 'One', values: { a: 100, b: 100 } }];
    const root = await draw({ orientation: 'horizontal', stacked: true, series: SERIES, data });
    expect(classesOf(root, '.cf-chart__label')).toEqual(['cf-chart__label cf-chart--s1', 'cf-chart__label cf-chart--s2']);
  });

  it('take the label color that the palette has for the color of the fill', () => {
    const sheet = fs.readFileSync(path.join(import.meta.dirname, 'chart.css'), 'utf8');
    const colors = [...sheet.matchAll(/--_color: var\((.*)\);\n\s+--_on-color: var\((.*)\);/gu)].map(([, fill, text]) => [fill, text]);
    const slots = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => [`--cf-color-dataviz-categorical-${n}`, `--cf-color-dataviz-on-categorical-${n}`]);
    const severities = ['critical', 'high', 'medium', 'low'].map((name) => [`--cf-color-severity-${name}`, `--cf-color-severity-on-${name}`]);
    expect(colors).toEqual([...slots, ...severities]);
  });
});

describe('bars and lines in one chart', () => {
  const settings = {
    series: [
      { key: 'a', label: 'Spend' },
      { key: 'b', label: 'Budget', type: 'line' },
    ],
    data: [
      { label: 'Q1', values: { a: 10, b: 20 } },
      { label: 'Q2', values: { a: 20, b: 20 } },
    ],
  };

  it('share one axis, and the line passes the middle of each bar', async () => {
    const root = await draw(settings);
    const [first, second] = boxesOf(root, BAR);
    const line = [...pathOf(root, '.cf-chart__line').matchAll(/([\d.]+),([\d.]+)/gu)].map(([, x, y]) => [Number(x), Number(y)]);
    expect(line[0]?.[0]).toBeCloseTo(((first?.x0 ?? 0) + (first?.x1 ?? 0)) / 2, 0);
    expect(line[1]?.[1]).toBeCloseTo(second?.y0 ?? 0, 0);
  });

  it('are told apart in the legend and in the tooltip by a square and a short line', async () => {
    const host = await mountElement('cf-chart', settings);
    expect(allInside(host, '.cf-legend__swatch').map((one) => one.classList.contains('cf-legend__swatch--line'))).toEqual([false, true]);
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(allInside(host, '.cf-chart__key').map((key) => key.getAttribute('class'))).toEqual([
      'cf-chart__key cf-chart__key--bar cf-chart--s1',
      'cf-chart__key cf-chart__key--line cf-chart--s2',
    ]);
  });

  it('stand upright, whatever the orientation', async () => {
    const [first, second] = boxesOf(await draw({ ...settings, orientation: 'horizontal' }), BAR);
    expect(first?.width).toBeCloseTo(second?.width ?? 0, 3);
  });
});

describe('a series that is a plan', () => {
  const data = DAYS.map((label, i) => ({ label, values: { left: 9 - 2 * i, ideal: 8 - 4 * i } }));
  const series = [
    { key: 'left', label: 'Remaining' },
    { key: 'ideal', label: 'Ideal', plan: true },
  ];

  it('is a line of its own class, in the legend and in the tooltip too', async () => {
    const host = await mountElement('cf-chart', { type: 'line', data, series });
    expect(allInside(host, '.cf-chart__line').map((line) => line.getAttribute('class'))).toEqual([
      'cf-chart__line cf-chart--s1',
      'cf-chart__line cf-chart--plan',
    ]);
    expect(allInside(host, '.cf-legend__swatch').map((one) => one.classList.contains('cf-chart__swatch--plan'))).toEqual([false, true]);
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(allInside(host, '.cf-chart__key').map((key) => key.classList.contains('cf-chart--plan'))).toEqual([false, true]);
  });

  it('has no dot at its end', async () => {
    const host = await mountElement('cf-chart', { type: 'line', data, series });
    expect(allInside(host, '.cf-chart__dot')).toHaveLength(1);
  });
});

describe('what a chart shows beside its lines', () => {
  const data = DAYS.map((label, i) => ({ label, values: { a: 10 + i } }));
  const series = [{ key: 'a', label: 'A' }];
  const note = (at: string): Promise<ShadowRoot> =>
    drawChart('cf-chart', {
      type: 'line',
      data,
      series,
      references: [
        { value: 11, label: 'Goal' },
        { value: 12, label: 'Limit' },
      ],
      annotations: [{ at, text: 'Launch' }],
    });

  it('puts the tooltip to the right of the date, and to the left where the right has no room', async () => {
    const layout = placeBoxes({ '.cf-chart-tooltip': [0, 0, 200, 80] });
    const host = await mountElement('cf-chart', { type: 'line', data, series });
    const left = (): number => Number.parseFloat(inside(host, '.cf-chart-tooltip').style.getPropertyValue('inset-inline-start'));
    const line = (): number => Number(inside(host, '.cf-chart__crosshair').getAttribute('x1'));
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(Math.abs(left() - line() - 14)).toBeLessThan(1);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(Math.abs(left() - line() + 14 + 200)).toBeLessThan(1);
    layout.restore();
  });

  it('draws every reference line, and no note for a date that is not in the data', async () => {
    const root = await note('2026-10-02');
    expect(textsIn(root, '.cf-reference-line__label')).toEqual(['Goal, 11', 'Limit, 12']);
    expect(root.querySelectorAll('.cf-chart-annotation__box')).toHaveLength(1);
    expect((await note('2026-11-30')).querySelectorAll('.cf-chart-annotation__box')).toHaveLength(0);
  });

  it('reads the date nearest to the pointer, and ignores a move after the chart lost its width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-chart', { type: 'line', data, series });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await point(area, 'pointermove', { clientX: 880, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toContain('Oct 3');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      const before = textsOf(host, '[aria-live="polite"]').join('');
      await point(area, 'pointermove', { clientX: 0, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe(before);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

const topOf = (line: Element): number => Math.min(...(line.getAttribute('d')?.match(/(?<=,)[\d.]+/gu) ?? []).map(Number));

describe('the areas of a chart', () => {
  const data = [
    { label: '2026-10-01', values: { a: 10, b: 5 } },
    { label: '2026-10-02', values: { a: 0, b: 4 } },
    { label: '2026-10-03', values: { a: 20 } },
  ];

  it('fill the room under the line, with no legend and no total for one series', async () => {
    const root = await drawChart('cf-chart', { type: 'area', series: SERIES.slice(0, 1), data });
    expect(root.querySelectorAll('.cf-chart__band')).toHaveLength(1);
    expect(root.querySelector('.cf-legend')).toBeNull();
    expect(textsIn(root, 'thead th')).toEqual(['Date', 'Alpha']);
  });

  it('are bands with a total when they are stacked, and the tooltip lists the top one first', async () => {
    const host = await mountElement('cf-chart', { type: 'area', stacked: true, series: SERIES, data });
    const { texts } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts.map((text) => text.replace(/^.*2026: /u, ''))).toEqual([
      'Alpha 10, Beta 5. Total 15',
      'Alpha 0, Beta 4. Total 4',
      'Alpha 20, Beta No data. Total 20',
    ]);
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Alpha', 'Beta', 'Total']);
    expect(textsOf(host, '.cf-chart__tip-row').map((row) => row.slice(0, 4))).toEqual(['Beta', 'Alph']);
  });

  it('draw every reference line, on an axis that reaches it', async () => {
    const references = [
      { value: 15, label: 'Goal' },
      { value: 40, label: 'Limit' },
    ];
    const root = await drawChart('cf-chart', { type: 'area', stacked: true, series: SERIES, data, references });
    expect(textsIn(root, '.cf-reference-line__label')).toEqual(['Goal, 15', 'Limit, 40']);
    const [goal = 0, limit = 0] = [...root.querySelectorAll('.cf-reference-line__line')].map((line) => Number(line.getAttribute('y1')));
    expect(limit).toBeGreaterThan(0);
    expect(limit).toBeLessThan(goal);
  });

  it('end the value axis at max when it is set, and draw a total above it at the edge', async () => {
    const root = await drawChart('cf-chart', { type: 'area', stacked: true, series: SERIES, data, max: 10 });
    const [low, high] = [...root.querySelectorAll('.cf-chart__line')].map(topOf);
    expect(low).toBeGreaterThan(0);
    expect(high).toBe(low);
  });
});

const many = (n: number) => Array.from({ length: n }, (_, i) => ({ key: `s${i}`, label: `Series ${i + 1}` }));
const nested = (root: ParentNode): Element[] => [...root.querySelectorAll('cf-chart')];
const all = (charts: readonly Element[], name: 'label' | 'min' | 'max' | 'series' | 'annotations') => charts.map((chart) => Reflect.get(chart, name));

describe('a chart of many lines', () => {
  const data = [
    { label: '2026-10-01', values: { s0: 1, s1: 10, s2: 3, s3: 4, s4: 5 } },
    { label: '2026-10-02', values: { s0: 2, s1: 20, s2: 3, s3: 4, s4: 5 } },
  ];
  const lines = (settings: object): Promise<ShadowRoot> => drawChart('cf-chart', { type: 'line', data, ...settings });

  it('draws up to 4 in one chart, and more than 4 as one small chart for each, named with the series and the title', async () => {
    expect(nested(await lines({ label: 'Patched', series: many(4) }))).toHaveLength(0);
    const root = await lines({ label: 'Patched', summary: 'All rose.', series: many(5) });
    expect(all(nested(root), 'label')).toEqual([1, 2, 3, 4, 5].map((n) => `Series ${n}, Patched`));
    expect(textsIn(root, 'h3[part="title"]')).toEqual(many(5).map(({ label }) => label));
    expect(root.querySelector('figure')?.getAttribute('aria-label')).toBe('Patched');
    expect(root.querySelector('figcaption')?.textContent).toBe('All rose.');
  });

  it('follows the layout that is set, whatever the number of series', async () => {
    expect(nested(await lines({ layout: 'single', series: many(5) }))).toHaveLength(0);
    expect(nested(await lines({ layout: 'multiples', series: many(2) }))).toHaveLength(2);
  });

  it('gives the small charts one value range that holds every value and every reference line, unless min and max are set', async () => {
    const root = await lines({ series: many(5), references: [{ value: 30, label: 'Goal' }] });
    expect([new Set(all(nested(root), 'min')), new Set(all(nested(root), 'max'))]).toEqual([new Set([0]), new Set([30])]);
    const set = await lines({ series: many(5), min: -5, max: 50 });
    expect([new Set(all(nested(set), 'min')), new Set(all(nested(set), 'max'))]).toEqual([new Set([-5]), new Set([50])]);
  });

  it('gives each small chart its own color and its own notes, and a note without a series to the first', async () => {
    const annotations = [
      { at: '2026-10-01', text: 'First' },
      { at: '2026-10-02', series: 's2', text: 'Third' },
    ];
    const charts = nested(await lines({ series: many(5), annotations }));
    expect(all(charts, 'series')).toEqual(many(5).map((one, i) => [{ ...one, color: i + 1 }]));
    expect(all(charts, 'annotations')).toEqual([[annotations[0]], [], [annotations[1]], [], []]);
  });
});

const rows = (values: readonly (number | null)[]) => values.map((value, i) => ({ label: `D${i + 1}`, value }));
const small = (settings: object, size: [number, number] = [120, 30]): Promise<ShadowRoot> => draw({ display: 'spark', ...settings }, size);
const nameOf = (root: ParentNode): string | null | undefined => root.querySelector('svg')?.getAttribute('aria-label');
const levels = (root: ParentNode, name: string): number[] =>
  [...root.querySelectorAll(`.cf-chart__${name}`)].map((line) => Number(line.getAttribute('y1')));

describe('a small chart', () => {
  it('has no axes, legend or table, and says how its values run', async () => {
    const root = await small({ type: 'line', label: 'Spend', data: rows([5, null, 2, 9, 4]), format: 'currency' });
    expect(root.querySelector('.cf-chart-axis, .cf-legend, table')).toBeNull();
    expect(nameOf(root)).toBe('Spend: from $5 to $4, low $2, high $9');
    expect(nameOf(await small({ type: 'line', data: [] }))).toBe('No data');
  });

  it('names each series, and the line that they are compared with', async () => {
    const data = [
      { label: 'Mon', values: { a: 1, b: 2 } },
      { label: 'Tue', values: { a: 3, b: 2 } },
    ];
    const root = await small({ label: 'Orders', series: SERIES, data, references: [{ value: 4, label: 'Goal' }] });
    expect(nameOf(root)).toBe('Orders: Alpha: from 1 to 3, low 1, high 3; Beta: from 2 to 2, low 2, high 2; Goal, 4');
  });

  it('is hidden from assistive technology when it is decorative', async () => {
    const svg = (await small({ data: rows([1, 2]), decorative: true })).querySelector('svg');
    expect([svg?.getAttribute('aria-hidden'), svg?.getAttribute('role'), svg?.getAttribute('aria-label')]).toEqual(['true', null, null]);
  });

  it('draws a line that breaks at a gap and ends in a dot on the last number', async () => {
    const root = await small({ type: 'line', data: rows([1, 3, null, 2, 4, null]) });
    expect(pathOf(root, '.cf-chart__line').match(/M/gu)).toHaveLength(2);
    expect(Number(root.querySelector('.cf-chart__dot')?.getAttribute('cx'))).toBeCloseTo(6 + (4 * (120 - 12)) / 5, 1);
    expect(root.querySelector('.cf-chart__band')).toBeNull();
  });

  it('draws no line for one number or no size, and a flat line at mid height for equal values', async () => {
    expect((await small({ type: 'line', data: rows([null, 7, null]) })).querySelector('.cf-chart__line')).toBeNull();
    expect((await small({ type: 'line', data: rows([1, 2]) }, [0, 0])).querySelector('.cf-chart__line')).toBeNull();
    expect(pathOf(await small({ type: 'line', data: rows([4, 4, 4]) }), '.cf-chart__line')).toBe('M6.0,15.0L60.0,15.0L114.0,15.0');
  });

  it('draws a line at min and at max, and the reference at its place between them', async () => {
    const references = [{ value: 75, label: 'Goal' }];
    const root = await small({ type: 'line', data: rows([10, 50, 90]), min: 0, max: 100, references }, [120, 40]);
    const [bottom = 0, top = 0] = levels(root, 'scale');
    expect(bottom).toBeGreaterThan(top);
    expect((bottom - (levels(root, 'target')[0] ?? 0)) / (bottom - top)).toBeCloseTo(0.75, 1);
    expect(levels(await small({ type: 'line', data: rows([1, 2]) }), 'scale')).toEqual([]);
  });

  it('draws one bar for each number, a gap for a missing one, and a base line only when a value is below zero', async () => {
    const plain = await small({ data: rows([3, null, 6]) });
    expect(plain.querySelectorAll(BAR)).toHaveLength(2);
    expect(levels(plain, 'baseline')).toEqual([]);
    expect(levels(await small({ data: rows([4, -4]) }), 'baseline')).toEqual([15.5]);
    expect((await small({ data: rows([null, null]) })).querySelectorAll(BAR)).toHaveLength(0);
  });

  it('opens the full chart with the same data in a dialog when it is pressed, and takes it away when the dialog closes', async () => {
    const host = await mountElement('cf-chart', { display: 'spark', expandable: true, type: 'line', label: 'Spend', data: rows([1, 2]) });
    const button = inside(host, '[part="expand"]');
    expect(button.getAttribute('aria-label')).toBe('Spend: from 1 to 2, low 1, high 2');
    expect(allInside(host, '[part="full-chart"]')).toHaveLength(0);
    await point(button, 'click');
    const full = inside(host, '[part="full-chart"]');
    expect(['label', 'type', 'data'].map((name) => Reflect.get(full, name))).toEqual(['Spend', 'line', rows([1, 2])]);
    const heard = vi.fn<() => void>();
    host.addEventListener('cf-close', heard);
    await point(inside(host, '[part="dialog"]'), 'cf-close');
    expect(allInside(host, '[part="full-chart"]')).toHaveLength(0);
    expect(heard).not.toHaveBeenCalled();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['color', 'decorative', 'expandable', 'headingLevel', 'labels', 'layout', 'min', 'orientation', 'stacked', 'type', 'valueLabel'],
  parts: ['full-chart', 'tooltip'],
  classes: [
    'cf-chart--negative',
    'cf-chart--plan',
    'cf-chart--positive',
    'cf-chart--s3',
    'cf-chart--s4',
    'cf-chart--s5',
    'cf-chart--s6',
    'cf-chart--s7',
    'cf-chart--s8',
    'cf-chart--severity-critical',
    'cf-chart--severity-high',
    'cf-chart--severity-low',
    'cf-chart--severity-medium',
    'cf-chart__band',
    'cf-chart__bar--active',
    'cf-chart__baseline',
    'cf-chart__crosshair',
    'cf-chart__key',
    'cf-chart__key--line',
    'cf-chart__label',
    'cf-chart__scale',
    'cf-chart__swatch--plan',
    'cf-chart__target',
    'cf-chart__tip',
    'cf-chart__tip-row',
    'cf-chart__tip-value',
  ],
});
