import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { barBoxes, barsUnder, drawChart, noteBox, referenceLabelEnd } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './bar-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { boxesOf } from '../../../../spec-support/mark-box.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { samples } from './bar-chart.samples.ts';

describe('bar-chart', () => {
  it('renders cf-bar-chart with its defaults', async () => {
    const host = await mount('<cf-bar-chart></cf-bar-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// The last bar is the only one that rises above the line at 40.
const DATA = ['North', 'South', 'East', 'West', 'Center', 'Coast', 'Hills', 'Plains'].map((label, i) => ({ label, value: i === 7 ? 48 : 30 }));

describe('the labels of a bar chart', () => {
  it('shows the value of the highest bar only when there are more than six bars and labels is auto', async () => {
    const root = await drawChart('cf-bar-chart', { data: DATA, labels: 'auto' });
    expect([...root.querySelectorAll('.cf-chart-axis__value')].map((one) => one.textContent)).toEqual(['48']);
  });

  // Every bar is as tall as the bar with the note, so no side of its point is free of bars.
  it('puts the box of a note where it lies over no bar', async () => {
    const root = await drawChart('cf-bar-chart', {
      data: DATA.map((one) => ({ ...one, value: 48 })),
      annotations: [{ label: 'Plains', text: 'Data backfill' }],
    });
    expect(barsUnder(noteBox(root), barBoxes(root, '.cf-bar-chart__bar'))).toEqual([]);
  });

  it('puts the box of a note at least the label gap from a reference line', async () => {
    const root = await drawChart('cf-bar-chart', {
      data: DATA,
      references: [{ value: 40, label: 'Weekly target' }],
      annotations: [{ label: 'Plains', text: 'Data backfill' }],
    });
    const line = Number(root.querySelector('.cf-reference-line__line')?.getAttribute('y1'));
    const box = noteBox(root);
    expect(Math.min(Math.abs(box.y0 - line), Math.abs(box.y1 - line))).toBeGreaterThanOrEqual(6);
    expect(box.y0 < line && line < box.y1).toBe(false);
  });

  it('ends the label of a reference line before a bar that rises above the line', async () => {
    const root = await drawChart('cf-bar-chart', { data: DATA, references: [{ value: 40, label: 'Weekly target' }] });
    const tallest = barBoxes(root, '.cf-bar-chart__bar').at(-1);
    expect(referenceLabelEnd(root)).toBeLessThan(tallest?.x0 ?? Number.NaN);
  });

  it('writes the label of a reference line in two lines where it fits between two bars only so', async () => {
    const data = [48, 2, 48].map((value, i) => ({ label: `Week ${i + 1}`, value }));
    const root = await drawChart(
      'cf-bar-chart',
      { data, labels: 'none', references: [{ value: 30, label: 'Target for the week of the first release' }] },
      400,
    );
    expect([...root.querySelectorAll('.cf-reference-line__label tspan')].map((line) => line.textContent)).toEqual([
      'Target for the week of',
      'the first release, 30',
    ]);
  });
});

const SERIES = [
  { key: 'a', label: 'Alpha' },
  { key: 'b', label: 'Beta' },
];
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
const SIZE: [number, number] = [600, 300];
const BAR = '.cf-bar-chart__bar';
const draw = async (settings: object): Promise<ShadowRoot> => drawn('cf-bar-chart', settings, SIZE);
const valuesOf = (root: ShadowRoot): (string | null)[] => [...root.querySelectorAll('.cf-chart-axis__value')].map((text) => text.textContent);

describe('the reading of a bar chart', () => {
  it('names each series of a category that has bars side by side, and tells the page once for each move', async () => {
    const host = await mountElement('cf-bar-chart', { series: SERIES, data: GROUPS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['One: Alpha 10, Beta 5', 'Two: Alpha 0, Beta -4', 'Three: Alpha 20, Beta No data']);
    expect(indexesOf(told)).toEqual([0, 1, 2]);
  });

  it('names the parts of a stack and their total, in the reading, the table and the event', async () => {
    const host = await mountElement('cf-bar-chart', { series: SERIES, data: STACKS, stacked: true });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['One: Alpha 10, Beta 5. Total 15', 'Two: Alpha No data, Beta 0. Total 0']);
    expect(textsOf(host, 'tbody tr')).toEqual(['One10515', 'TwoNo data00', 'Three20020']);
    expect(told).toEqual([
      { index: 0, label: 'One', value: 15, values: { a: 10, b: 5 } },
      { index: 1, label: 'Two', value: 0, values: { a: null, b: 0 } },
    ]);
  });

  it('writes a label that is a day as a date, and tells the page the label of the data', async () => {
    const host = await mountElement('cf-bar-chart', { data: [{ label: '2026-10-01', value: 3 }] });
    const { texts, told } = await readKeys(host, ['ArrowRight']);
    expect(texts).toEqual(['Thu, Oct 1, 2026: 3']);
    expect(told).toEqual([{ index: 0, label: '2026-10-01', value: 3 }]);
    expect(textsOf(host, 'thead th')).toEqual(['Date', 'Value']);
  });

  it('puts the largest first with sort value, by the total of the series', async () => {
    const host = await mountElement('cf-bar-chart', { series: SERIES, data: STACKS, stacked: true, sort: 'value' });
    expect(textsOf(host, 'tbody th')).toEqual(['Three', 'One', 'Two']);
  });
});

describe.each(['vertical', 'horizontal'] as const)('the bars of a %s bar chart', (orientation) => {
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

describe('the names of a bar chart', () => {
  it('break into lines around the middle of a lying bar', async () => {
    const data = [
      { label: 'One', value: 1 },
      { label: 'Regional containers received on weekdays', value: 2 },
    ];
    const root = await drawn('cf-bar-chart', { orientation: 'horizontal', data }, [360, 300]);
    expect([...root.querySelectorAll('tspan')].map((line) => line.getAttribute('dy'))).toEqual(['0.32em', '-0.28em', '1.2em']);
  });

  it('leave some days out under many upright bars', async () => {
    const data = Array.from({ length: 30 }, (_, i) => ({ label: `2026-10-${String(i + 1).padStart(2, '0')}`, value: i }));
    const names = [...(await draw({ data })).querySelectorAll('.cf-chart-axis__category')].map((name) => name.textContent);
    expect(names[0]).toBe('Oct 1');
    expect(names.length).toBeLessThan(15);
  });
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the parts of a lying stack', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-bar-chart', samples[2]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-bar-chart__label');
    expect(labels.off).toEqual([]);
    expect(root.querySelectorAll('.cf-bar-chart__label--severity-low')).toHaveLength(4);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'bar-chart.css'), 'cf-bar-chart__label')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['stacked'],
  parts: ['tooltip'],
  classes: [
    'cf-bar-chart__bar--active',
    'cf-bar-chart__bar--s3',
    'cf-bar-chart__bar--s4',
    'cf-bar-chart__bar--s5',
    'cf-bar-chart__bar--s6',
    'cf-bar-chart__bar--s7',
    'cf-bar-chart__bar--s8',
    'cf-bar-chart__key',
    'cf-bar-chart__key--s2',
    'cf-bar-chart__key--s3',
    'cf-bar-chart__key--s4',
    'cf-bar-chart__key--s5',
    'cf-bar-chart__key--s6',
    'cf-bar-chart__key--s7',
    'cf-bar-chart__key--s8',
    'cf-bar-chart__key--severity-critical',
    'cf-bar-chart__key--severity-high',
    'cf-bar-chart__key--severity-low',
    'cf-bar-chart__key--severity-medium',
    'cf-bar-chart__label--s1',
    'cf-bar-chart__label--s2',
    'cf-bar-chart__label--s3',
    'cf-bar-chart__label--s4',
    'cf-bar-chart__label--s5',
    'cf-bar-chart__label--s6',
    'cf-bar-chart__label--s7',
    'cf-bar-chart__label--s8',
    'cf-bar-chart__tip',
    'cf-bar-chart__tip-row',
    'cf-bar-chart__tip-value',
  ],
});
