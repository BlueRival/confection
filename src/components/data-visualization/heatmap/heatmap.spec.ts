import { describe, expect, it, vi } from 'vitest';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './heatmap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { samples } from './heatmap.samples.ts';

const scale = (host: HTMLElement): string | null => inside(host, '[part="legend"]').getAttribute('aria-label');

const live = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');

describe('heatmap', () => {
  it('renders cf-heatmap with its defaults', async () => {
    const host = await mount('<cf-heatmap></cf-heatmap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const AXES = {
    rows: [
      { key: 'r1', label: 'Records' },
      { key: 'r2', label: 'Orders' },
    ],
    columns: [
      { key: 'jan', label: 'Jan' },
      { key: 'feb', label: 'Feb' },
    ],
  };

  it('reads each cell with its row, column and value, "No data" for a missing cell, and tells the page the cell once', async () => {
    const host = await mountElement('cf-heatmap', {
      ...AXES,
      data: [
        { row: 'r1', column: 'jan', value: 5 },
        { row: 'r1', column: 'feb', value: 0 },
        { row: 'r2', column: 'feb', value: -3 },
      ],
    });
    const plot = inside(host, '[part="plot"]');
    const told = heard(host, 'cf-point-focus');
    const steps: string[] = [];
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft']) {
      await press(plot, key);
      steps.push(live(host));
    }
    expect(steps).toEqual(['Records, Jan: 5', 'Records, Feb: 0', 'Orders, Feb: -3', 'Orders, Jan: No data']);
    expect(told).toEqual([
      { index: 0, row: 'r1', column: 'jan', value: 5 },
      { index: 1, row: 'r1', column: 'feb', value: 0 },
      { index: 3, row: 'r2', column: 'feb', value: -3 },
      { index: 2, row: 'r2', column: 'jan', value: null },
    ]);
    await press(plot, 'ArrowLeft');
    expect(told).toHaveLength(4);
  });

  it('writes the table with the row column name, one column for each column, and "No data" for a pair with no item', async () => {
    const host = await mountElement('cf-heatmap', { ...AXES, rowLabel: 'Account', data: [{ row: 'r1', column: 'jan', value: 1200 }] });
    expect(textsOf(host, 'thead th')).toEqual(['Account', 'Jan', 'Feb']);
    expect(textsOf(host, 'tbody th, tbody td')).toEqual(['Records', '1,200', 'No data', 'Orders', 'No data', 'No data']);
  });

  it('names the lowest and highest value on the scale, from the data or from min and max when they are set', async () => {
    const data = [
      { row: 'r1', column: 'jan', value: -4 },
      { row: 'r2', column: 'feb', value: 9 },
    ];
    expect(scale(await mountElement('cf-heatmap', { ...AXES, data }))).toBe('Color scale from the lowest value, -4, to the highest value, 9.');
    expect(scale(await mountElement('cf-heatmap', { ...AXES, data, min: 0, max: 100 }))).toBe(
      'Color scale from the lowest value, 0, to the highest value, 100.',
    );
    expect(scale(await mountElement('cf-heatmap', { ...AXES, data: [{ row: 'r1', column: 'jan', value: 7 }] }))).toBe(
      'Color scale from the lowest value, 7, to the highest value, 7.',
    );
  });

  it('shows the empty state with its own heading and text when there is no data, no rows, or no columns', async () => {
    const data = [{ row: 'r1', column: 'jan', value: 1 }];
    const states = [
      { ...AXES, data: [] },
      { ...AXES, rows: [], data },
      { ...AXES, columns: [], data },
    ];
    for (const state of states) {
      const host = await mountElement('cf-heatmap', { ...state, emptyHeading: 'Nothing yet', emptyText: 'Try later.' });
      expect(Reflect.get(inside(host, 'cf-empty-state'), 'heading')).toBe('Nothing yet');
      const empty = inside(host, 'cf-empty-state');
      expect([empty.classList.contains('cf-chart-empty--md'), empty.textContent]).toEqual([true, 'Try later.']);
      expect(allInside(host, '[part="plot"], [part="legend"], [part="table"]')).toHaveLength(0);
    }
  });

  it('goes to the end or start of the row with End and Home, to the last or first cell with Control, and Escape clears the reading', async () => {
    const host = await mountElement('cf-heatmap', {
      ...AXES,
      data: [
        { row: 'r1', column: 'jan', value: 1 },
        { row: 'r2', column: 'feb', value: 2 },
      ],
    });
    const plot = inside(host, '[part="plot"]');
    await press(plot, 'End', { ctrlKey: true });
    expect(live(host)).toBe('Orders, Feb: 2');
    await press(plot, 'Home');
    expect(live(host)).toBe('Orders, Jan: No data');
    await press(plot, 'Home', { ctrlKey: true });
    expect(live(host)).toBe('Records, Jan: 1');
    await press(plot, 'End');
    expect(live(host)).toBe('Records, Feb: No data');
    await press(plot, 'Escape');
    expect(live(host)).toBe('');
  });

  it('reads the cell that the pointer is over, and none when the pointer is over a label', async () => {
    const host = await mountElement('cf-heatmap', { ...AXES, data: [{ row: 'r2', column: 'feb', value: 2 }] });
    const area = inside(host, '.cf-chart-axis__hit');
    const bottom = Number(area.getAttribute('height'));
    await point(area, 'pointermove', { clientX: 890, clientY: bottom - 5 });
    expect(live(host)).toBe('Orders, Feb: 2');
    await point(area, 'pointermove', { clientX: 10, clientY: bottom - 5 });
    expect(live(host)).toBe('');
    await point(area, 'pointerdown', { clientX: 890, clientY: bottom - 5 });
    await point(area, 'pointermove', { clientX: 890, clientY: 2 });
    expect(live(host)).toBe('');
  });

  it('shortens a column name that has no room to its short name, or to its first letters, and breaks a long row name into two lines', async () => {
    const columns = [
      { key: 'a', label: 'Alexandria harbor north', short: 'AHN' },
      { key: 'b', label: 'Barcelona harbor south' },
      { key: 'c', label: 'Cork' },
    ];
    const root = await drawChart(
      'cf-heatmap',
      { rows: [{ key: 'r', label: 'Containers received on weekdays' }], columns, data: [{ row: 'r', column: 'a', value: 1 }] },
      360,
    );
    expect([...root.querySelectorAll('svg text[text-anchor="middle"].cf-chart-axis__category')].map((text) => text.textContent)).toEqual([
      'AHN',
      'Bar',
      'Cork',
    ]);
    expect([...root.querySelectorAll('tspan')].map((line) => line.getAttribute('dy'))).toEqual(['-0.2em', '1.2em']);
  });

  checkReading(samples, { atEnd: 'stays' });
});

describe('the keys of heatmap', () => {
  it('leave a key that is not a grid key to the browser, and stay on the same cell', async () => {
    const host = await mountElement('cf-heatmap', {
      rows: [{ key: 'r1', label: 'Records' }],
      columns: [{ key: 'jan', label: 'Jan' }],
      data: [{ row: 'r1', column: 'jan', value: 5 }],
    });
    const plot = inside(host, '[part="plot"]');
    await press(plot, 'ArrowRight');
    const event = await press(plot, 'x');
    expect([event.defaultPrevented, live(host)]).toEqual([false, 'Records, Jan: 5']);
  });
});

describe('heatmap when the data changes under the reader', () => {
  const AXES = {
    rows: [
      { key: 'r1', label: 'Records' },
      { key: 'r2', label: 'Orders' },
    ],
    columns: [{ key: 'jan', label: 'Jan' }],
  };

  it('reads no cell when the cell the reader was on is gone after a row is taken away, and does not tell the page', async () => {
    const host = await mountElement('cf-heatmap', { ...AXES, data: [{ row: 'r2', column: 'jan', value: 2 }] });
    const plot = inside(host, '[part="plot"]');
    await press(plot, ['ArrowRight', 'ArrowDown']);
    expect(live(host)).toBe('Orders, Jan: 2');
    const told = heard(host, 'cf-point-focus');
    const before = told.length;
    Reflect.set(host, 'rows', [{ key: 'r1', label: 'Records' }]);
    await rendered();
    expect(live(host)).toBe('');
    expect(told).toHaveLength(before);
  });

  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-heatmap', { ...AXES, data: [{ row: 'r2', column: 'jan', value: 2 }] });
      await resize(900);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 500, clientY: 50 });
      expect(live(host)).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText'],
  classes: ['cf-heatmap', 'cf-heatmap__cell--active'],
});
