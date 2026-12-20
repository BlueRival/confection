import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './roadmap-chart.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './roadmap-chart.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';

describe('roadmap-chart', () => {
  it('renders cf-roadmap-chart with its defaults', async () => {
    const host = await mount('<cf-roadmap-chart></cf-roadmap-chart>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

describe('roadmap-chart by a person', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [
    { id: 'i1', label: 'First', lane: 'l', start: '2026-Q3', end: '2026-Q4', status: 'done' },
    { id: 'i2', label: 'Second', lane: 'l', start: '2027-Q1', end: '2027-Q1' },
  ];

  it('reads each initiative with its lane, status and quarters, a missing status as Planned, and tells the page once for each move', async () => {
    const host = await mountElement('cf-roadmap-chart', { lanes: LANES, initiatives: ITEMS });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual(['First, Lane: Done, Q3 2026 to Q4 2026', 'Second, Lane: Planned, Q1 2027', 'First, Lane: Done, Q3 2026 to Q4 2026']);
    expect(told.map((t) => Reflect.get(t as object, 'id'))).toEqual(['i1', 'i2', 'i1']);
  });

  it('writes the table with one row for each initiative, and shows its own empty state with none', async () => {
    const host = await mountElement('cf-roadmap-chart', { lanes: LANES, initiatives: ITEMS });
    expect(textsOf(host, 'tbody tr')).toEqual(['FirstLaneQ3 2026Q4 2026Done', 'SecondLaneQ1 2027Q1 2027Planned']);
    const empty = await mountElement('cf-roadmap-chart', { lanes: LANES, initiatives: [], emptyHeading: 'Nothing planned' });
    expect(Reflect.get(empty.shadowRoot?.querySelector('cf-chart-empty-state') as object, 'heading')).toBe('Nothing planned');
  });
});

const numbers = (el: Element, ...names: string[]): number[] => names.map((n) => Number(el.getAttribute(n)));

describe('roadmap-chart compact layout', () => {
  const LANES = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ];
  const ITEMS = [
    { id: 'i1', label: 'Build', lane: 'a', start: '2026-Q1', end: '2026-Q3', status: 'done' },
    { id: 'i2', label: 'Test', lane: 'a', start: '2026-Q2', end: '2026-Q4', status: 'in-progress' },
    { id: 'i3', label: 'Ship', lane: 'b', start: '2026-Q4', end: '2026-Q4' },
  ];
  const WIDTH = 400;

  it('under 560 px draws every lane and initiative with its name and status, inside the drawing, one under the other', async () => {
    const root = await drawChart('cf-roadmap-chart', { lanes: LANES, initiatives: ITEMS }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    expect([...plot.querySelectorAll('.cf-roadmap-chart__lane-label--band')].map((t) => t.textContent)).toEqual(['Alpha', 'Beta']);
    expect([...plot.querySelectorAll('.cf-roadmap-chart__name--outside')].map((t) => t.textContent)).toEqual(['Build', 'Test', 'Ship']);
    expect([...plot.querySelectorAll('.cf-roadmap-chart__status--outside')].map((t) => t.textContent)).toEqual(['Done', 'In progress', 'Planned']);
    expect(plot.querySelectorAll('.cf-roadmap-chart__lane-label:not(.cf-roadmap-chart__lane-label--band)')).toHaveLength(0);
    const bars = [...plot.querySelectorAll('rect.cf-roadmap-chart__bar')].map((r) => numbers(r, 'x', 'y', 'width', 'height'));
    expect(bars).toHaveLength(3);
    for (const [x = 0, , width = 0] of bars) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x + width).toBeLessThanOrEqual(WIDTH);
    }
    // Items that overlap in time are in separate rows: a one-line initiative has a row of 56 px, so the names are at least that far apart.
    const nameYs = [...plot.querySelectorAll('.cf-roadmap-chart__name--outside')].map((t) => Number(t.getAttribute('y')));
    for (let i = 1; i < nameYs.length; i += 1) {
      expect((nameYs[i] ?? 0) - (nameYs[i - 1] ?? 0)).toBeGreaterThanOrEqual(56);
    }
  });

  it('puts each name at the left and each status word at the right edge, and sets bars by quarter', async () => {
    const root = await drawChart('cf-roadmap-chart', { lanes: LANES, initiatives: ITEMS, from: '2026-Q1', to: '2026-Q4' }, WIDTH);
    const plot = root.querySelector('[part="plot"] svg') as Element;
    for (const name of plot.querySelectorAll('.cf-roadmap-chart__name--outside')) {
      expect(name.getAttribute('x')).toBe('8');
    }
    for (const word of plot.querySelectorAll('.cf-roadmap-chart__status--outside')) {
      expect(word.getAttribute('x')).toBe(String(WIDTH - 8));
      expect(word.getAttribute('text-anchor')).toBe('end');
    }
    // 4 quarters across x 4 to 396: a column is 98 px, and a bar is inset 2 px each side.
    const [build = [], , ship = []] = [...plot.querySelectorAll('rect.cf-roadmap-chart__bar')].map((r) => numbers(r, 'x', 'width'));
    expect(build).toEqual([6, 3 * 98 - 4]);
    expect(ship).toEqual([4 + 3 * 98 + 2, 98 - 4]);
  });

  it('draws a ring around the bar of the initiative being read, and a today line only in the quarters shown', async () => {
    const settings = { lanes: LANES, initiatives: ITEMS, from: '2026-Q1', to: '2026-Q4' };
    const root = await drawChart('cf-roadmap-chart', { ...settings, today: '2026-05-01' }, WIDTH);
    expect([root.querySelectorAll('.cf-roadmap-chart__bar--active').length, root.querySelectorAll('[part="reference-line"]').length]).toEqual([0, 1]);
    await readKeys(root.host as HTMLElement, ['ArrowRight']);
    const ring = root.querySelector('.cf-roadmap-chart__bar--active') as Element;
    const bar = ring.parentElement?.querySelector('.cf-roadmap-chart__bar') as Element;
    const [x = 0, y = 0, width = 0, height = 0] = numbers(bar, 'x', 'y', 'width', 'height');
    expect(numbers(ring, 'x', 'y', 'width', 'height')).toEqual([x - 2, y - 2, width + 4, height + 4]);
    expect((await drawChart('cf-roadmap-chart', { ...settings, today: '2027-05-01' }, WIDTH)).querySelector('[part="reference-line"]')).toBeNull();
  });
});

describe('a roadmap chart that loses its width', () => {
  const LANES = [{ key: 'l', label: 'Lane' }];
  const ITEMS = [{ id: 'i1', label: 'First', lane: 'l', start: '2026-Q3', end: '2026-Q4' }];

  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-roadmap-chart', { lanes: LANES, initiatives: ITEMS });
      await resize(600);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 300, clientY: 80 });
      expect(textsOf(host, '[aria-live="polite"]').join('')).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: [
    'cf-roadmap-chart',
    'cf-roadmap-chart__bar--active',
    'cf-roadmap-chart__lane-band',
    'cf-roadmap-chart__lane-label--band',
    'cf-roadmap-chart__name--outside',
    'cf-roadmap-chart__status--outside',
  ],
});
