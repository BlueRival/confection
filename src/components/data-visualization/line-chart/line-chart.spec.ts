import { describe, expect, it, vi } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { placeBoxes } from '../../../../spec-support/layout.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import './line-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './line-chart.samples.ts';

describe('line-chart', () => {
  it('renders cf-line-chart with its defaults', async () => {
    const host = await mount('<cf-line-chart></cf-line-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('a series that is a plan', () => {
  const data = ['2026-10-01', '2026-10-02', '2026-10-03'].map((label, i) => ({ label, values: { left: 9 - 2 * i, ideal: 8 - 4 * i } }));
  const series = [
    { key: 'left', label: 'Remaining' },
    { key: 'ideal', label: 'Ideal', plan: true },
  ];

  it('draws the plan as a dashed line of its own class, in the legend and in the tooltip too', async () => {
    const host = await mountElement('cf-line-chart', { data, series });
    expect(allInside(host, '.cf-line-chart__line').map((line) => line.getAttribute('class'))).toEqual([
      'cf-line-chart__line cf-line-chart__line--s1',
      'cf-line-chart__line cf-line-chart__line--plan',
    ]);
    expect(allInside(host, '.cf-legend__swatch').map((one) => one.classList.contains('cf-line-chart__swatch--plan'))).toEqual([false, true]);
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(allInside(host, '.cf-chart-tooltip__key').map((key) => key.classList.contains('cf-line-chart__key--plan'))).toEqual([false, true]);
  });

  it('labels the end of the data lines only', async () => {
    const host = await mountElement('cf-line-chart', { data, series });
    expect(allInside(host, '.cf-line-chart__dot')).toHaveLength(1);
  });
});

describe('what a line chart shows beside its lines', () => {
  const data = ['2026-10-01', '2026-10-02', '2026-10-03'].map((label, i) => ({ label, values: { a: 10 + i } }));
  const series = [{ key: 'a', label: 'A' }];
  const note = (at: string): Promise<ShadowRoot> =>
    drawChart('cf-line-chart', {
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
    const host = await mountElement('cf-line-chart', { data, series });
    const left = (): number => Number.parseFloat(inside(host, '.cf-chart-tooltip').style.getPropertyValue('inset-inline-start'));
    const line = (): number => Number(inside(host, '.cf-line-chart__crosshair').getAttribute('x1'));
    await press(inside(host, '[part="plot"]'), 'Home');
    expect(Math.abs(left() - line() - 14)).toBeLessThan(1);
    await press(inside(host, '[part="plot"]'), 'End');
    expect(Math.abs(left() - line() + 14 + 200)).toBeLessThan(1);
    layout.restore();
  });

  it('draws every reference line, and no note for a date that is not in the data', async () => {
    const drawn = await note('2026-10-02');
    expect([...drawn.querySelectorAll('.cf-reference-line__label')].map((one) => one.textContent)).toEqual(['Goal, 11', 'Limit, 12']);
    expect(drawn.querySelectorAll('.cf-chart-annotation__box')).toHaveLength(1);
    expect((await note('2026-11-30')).querySelectorAll('.cf-chart-annotation__box')).toHaveLength(0);
  });
});

describe('a line chart that loses its width', () => {
  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-line-chart', {
        data: [
          { label: '2026-10-01', values: { a: 10 } },
          { label: '2026-10-02', values: { a: 12 } },
        ],
        series: [{ key: 'a', label: 'A' }],
      });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 500, clientY: 50 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

const many = (n: number) => Array.from({ length: n }, (_, i) => ({ key: `s${i}`, label: `Series ${i + 1}` }));
const nested = (root: ParentNode): Element[] => [...root.querySelectorAll('cf-line-chart')];
const all = (charts: readonly Element[], name: 'label' | 'min' | 'max' | 'series' | 'annotations') => charts.map((chart) => Reflect.get(chart, name));

describe('a line chart of many series', () => {
  const data = [
    { label: '2026-10-01', values: { s0: 1, s1: 10, s2: 3, s3: 4, s4: 5 } },
    { label: '2026-10-02', values: { s0: 2, s1: 20, s2: 3, s3: 4, s4: 5 } },
  ];

  it('draws up to 4 series in one chart, and more than 4 as one small chart for each, named with the series and the title', async () => {
    expect(nested(await drawChart('cf-line-chart', { label: 'Patched', series: many(4), data }))).toHaveLength(0);
    const root = await drawChart('cf-line-chart', { label: 'Patched', summary: 'All rose.', series: many(5), data });
    expect(all(nested(root), 'label')).toEqual([1, 2, 3, 4, 5].map((n) => `Series ${n}, Patched`));
    expect([...root.querySelectorAll('h3[part="title"]')].map((title) => title.textContent)).toEqual(many(5).map(({ label }) => label));
    expect(root.querySelector('figure')?.getAttribute('aria-label')).toBe('Patched');
    expect(root.querySelector('figcaption')?.textContent).toBe('All rose.');
  });

  it('follows the layout that is set, whatever the number of series', async () => {
    expect(nested(await drawChart('cf-line-chart', { layout: 'single', series: many(5), data }))).toHaveLength(0);
    expect(nested(await drawChart('cf-line-chart', { layout: 'multiples', series: many(2), data }))).toHaveLength(2);
  });

  it('gives the small charts one value range that holds every value and every reference line, unless min and max are set', async () => {
    const root = await drawChart('cf-line-chart', { series: many(5), data, references: [{ value: 30, label: 'Goal' }] });
    expect([new Set(all(nested(root), 'min')), new Set(all(nested(root), 'max'))]).toEqual([new Set([0]), new Set([30])]);
    const set = await drawChart('cf-line-chart', { series: many(5), data, min: -5, max: 50 });
    expect([new Set(all(nested(set), 'min')), new Set(all(nested(set), 'max'))]).toEqual([new Set([-5]), new Set([50])]);
  });

  it('gives each small chart its own color and its own notes, and a note without a series to the first', async () => {
    const annotations = [
      { label: '2026-10-01', text: 'First' },
      { label: '2026-10-02', series: 's2', text: 'Third' },
    ];
    const charts = nested(await drawChart('cf-line-chart', { series: many(5), data, annotations }));
    expect(all(charts, 'series')).toEqual(many(5).map((one, i) => [{ ...one, slot: i + 1 }]));
    expect(all(charts, 'annotations')).toEqual([[annotations[0]], [], [annotations[1]], [], []]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['headingLevel', 'layout'],
  classes: [
    'cf-line-chart__crosshair',
    'cf-line-chart__dot--plan',
    'cf-line-chart__dot--s4',
    'cf-line-chart__dot--s5',
    'cf-line-chart__dot--s6',
    'cf-line-chart__dot--s7',
    'cf-line-chart__dot--s8',
    'cf-line-chart__key--plan',
    'cf-line-chart__key--s1',
    'cf-line-chart__key--s2',
    'cf-line-chart__key--s3',
    'cf-line-chart__key--s4',
    'cf-line-chart__key--s5',
    'cf-line-chart__key--s6',
    'cf-line-chart__key--s7',
    'cf-line-chart__key--s8',
    'cf-line-chart__line--s4',
    'cf-line-chart__line--s5',
    'cf-line-chart__line--s6',
    'cf-line-chart__line--s7',
    'cf-line-chart__line--s8',
    'cf-line-chart__tooltip-row',
  ],
});

describe('a line chart whose labels are not days', () => {
  it('writes the labels as they are, under the axis, in the tooltip and in the table', async () => {
    const data = ['Mon', 'Tue', 'Wed'].map((label, i) => ({ label, values: { a: 10 + i } }));
    const root = await drawChart('cf-line-chart', { data, series: [{ key: 'a', label: 'A' }] }, 600);
    expect([...root.querySelectorAll('.cf-chart-axis__category')].map((one) => one.textContent)).toEqual(['Mon', 'Tue', 'Wed']);
    expect([...root.querySelectorAll('table th')].map((one) => one.textContent)).toEqual(['Category', 'A', 'Mon', 'Tue', 'Wed']);
  });
});
