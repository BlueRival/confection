import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './heatmap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './heatmap.samples.ts';

describe('heatmap', () => {
  it('renders bx-heatmap with its defaults', async () => {
    const host = await mount('<bx-heatmap></bx-heatmap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const AXES = { rows: [{ key: 'r1', label: 'Records' }, { key: 'r2', label: 'Orders' }], columns: [{ key: 'jan', label: 'Jan' }, { key: 'feb', label: 'Feb' }] };
  const live = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');

  it('reads each cell with its row, column and value, "No data" for a missing cell, and tells the page the cell once', async () => {
    const host = await mountElement('bx-heatmap', { ...AXES, data: [{ row: 'r1', column: 'jan', value: 5 }, { row: 'r1', column: 'feb', value: 0 }, { row: 'r2', column: 'feb', value: -3 }] });
    const plot = inside(host, '[part="plot"]');
    const told = heard(host, 'bx-point-focus');
    const steps: string[] = [];
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft']) {
      await press(plot, key);
      steps.push(live(host));
    }
    expect(steps).toEqual(['Records, Jan: 5', 'Records, Feb: 0', 'Orders, Feb: -3', 'Orders, Jan: No data']);
    expect(told).toEqual([
      { index: 0, row: 'r1', column: 'jan', value: 5 }, { index: 1, row: 'r1', column: 'feb', value: 0 },
      { index: 3, row: 'r2', column: 'feb', value: -3 }, { index: 2, row: 'r2', column: 'jan', value: null },
    ]);
    await press(plot, 'ArrowLeft');
    expect(told).toHaveLength(4);
  });

  it('writes the table with the row column name, one column for each column, and "No data" for a pair with no item', async () => {
    const host = await mountElement('bx-heatmap', { ...AXES, rowLabel: 'Account', data: [{ row: 'r1', column: 'jan', value: 1200 }] });
    expect(textsOf(host, 'thead th')).toEqual(['Account', 'Jan', 'Feb']);
    expect(textsOf(host, 'tbody th, tbody td')).toEqual(['Records', '1,200', 'No data', 'Orders', 'No data', 'No data']);
  });

  it('names the lowest and highest value on the scale, from the data or from min and max when they are set', async () => {
    const data = [{ row: 'r1', column: 'jan', value: -4 }, { row: 'r2', column: 'feb', value: 9 }];
    const scale = (host: HTMLElement): string | null => inside(host, '[part="legend"]').getAttribute('aria-label');
    expect(scale(await mountElement('bx-heatmap', { ...AXES, data }))).toBe('Color scale from the lowest value, -4, to the highest value, 9.');
    expect(scale(await mountElement('bx-heatmap', { ...AXES, data, min: 0, max: 100 }))).toBe('Color scale from the lowest value, 0, to the highest value, 100.');
    expect(scale(await mountElement('bx-heatmap', { ...AXES, data: [{ row: 'r1', column: 'jan', value: 7 }] }))).toBe('Color scale from the lowest value, 7, to the highest value, 7.');
  });

  it('shows the empty state with its own heading and text when there is no data, no rows, or no columns', async () => {
    const data = [{ row: 'r1', column: 'jan', value: 1 }];
    const states = [{ ...AXES, data: [] }, { ...AXES, rows: [], data }, { ...AXES, columns: [], data }];
    for (const state of states) {
      const host = await mountElement('bx-heatmap', { ...state, emptyHeading: 'Nothing yet', emptyText: 'Try later.' });
      expect(Reflect.get(inside(host, 'bx-chart-empty-state'), 'heading')).toBe('Nothing yet');
      expect(allInside(host, '[part="plot"], [part="legend"], [part="table"]')).toHaveLength(0);
    }
  });

  it('goes to the end or start of the row with End and Home, to the last or first cell with Control, and Escape clears the reading', async () => {
    const host = await mountElement('bx-heatmap', { ...AXES, data: [{ row: 'r1', column: 'jan', value: 1 }, { row: 'r2', column: 'feb', value: 2 }] });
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
    const host = await mountElement('bx-heatmap', { ...AXES, data: [{ row: 'r2', column: 'feb', value: 2 }] });
    const area = inside(host, '.bx-chart-axis__hit');
    const bottom = Number(area.getAttribute('height'));
    await point(area, 'pointermove', { clientX: 890, clientY: bottom - 5 });
    expect(live(host)).toBe('Orders, Feb: 2');
    await point(area, 'pointermove', { clientX: 10, clientY: bottom - 5 });
    expect(live(host)).toBe('');
    await point(area, 'pointerdown', { clientX: 890, clientY: bottom - 5 });
    await point(area, 'pointermove', { clientX: 890, clientY: 2 });
    expect(live(host)).toBe('');
  });

  checkReading(samples, { atEnd: 'stays' });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'scale', 'size'],
  classes: [
    'bx-heatmap', 'bx-heatmap__cell--active',
  ],
});
