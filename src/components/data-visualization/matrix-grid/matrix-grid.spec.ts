import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './matrix-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './matrix-grid.samples.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';

const live = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');

describe('matrix-grid', () => {
  it('renders cf-matrix-grid with its defaults', async () => {
    const host = await mount('<cf-matrix-grid></cf-matrix-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  const LINES = {
    rows: [
      { key: 'a', label: 'Alpha' },
      { key: 'b', label: 'Beta' },
    ],
    columns: [
      { key: 'x', label: 'North' },
      { key: 'y', label: 'South' },
    ],
  };
  const DATA = [
    { row: 'a', column: 'x', status: 'met', note: '' },
    { row: 'a', column: 'y', status: 'partial', note: 'Half done.' },
    { row: 'b', column: 'x', status: 'unknown', note: '' },
  ];

  it('tells a screen reader the status and note of each cell, "No status" for a cell with none, and moves by row with the down arrow', async () => {
    const host = await mountElement('cf-matrix-grid', { ...LINES, data: DATA });
    const plot = inside(host, '[part="plot"]');
    const told = heard(host, 'cf-point-focus');
    const steps: string[] = [];
    for (const key of ['ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp']) {
      await press(plot, key);
      steps.push(live(host));
    }
    expect(steps).toEqual([
      'Alpha, North: Implemented',
      'Alpha, South: Partly implemented. Half done.',
      'Beta, South: No status',
      'Beta, North: No status',
      'Alpha, North: Implemented',
    ]);
    expect(told).toEqual([
      { index: 0, row: 'a', column: 'x', status: 'met', note: '' },
      { index: 1, row: 'a', column: 'y', status: 'partial', note: 'Half done.' },
      { index: 3, row: 'b', column: 'y', status: null, note: '' },
      { index: 2, row: 'b', column: 'x', status: 'unknown', note: '' },
      { index: 0, row: 'a', column: 'x', status: 'met', note: '' },
    ]);
  });

  it('writes the table with one row for each row, the status names, and "No status" where a cell has no known status', async () => {
    const host = await mountElement('cf-matrix-grid', { ...LINES, data: DATA, rowLabel: 'Control' });
    expect(textsOf(host, 'thead th')).toEqual(['Control', 'North', 'South']);
    expect(textsOf(host, 'tbody th, tbody td')).toEqual(['Alpha', 'Implemented', 'Partly implemented', 'Beta', 'No status', 'No status']);
  });

  it('shows the empty state with the given heading, and no key or table, when there are no rows or no columns', async () => {
    const none = await mountElement('cf-matrix-grid', {
      rows: [],
      columns: LINES.columns,
      data: [],
      emptyHeading: 'No controls',
      emptyText: 'Add one.',
    });
    expect(Reflect.get(inside(none, 'cf-chart-empty-state'), 'heading')).toBe('No controls');
    expect(allInside(none, '[part="legend"], [part="plot"], [part="table"]')).toHaveLength(0);
    const noColumns = await mountElement('cf-matrix-grid', { rows: LINES.rows, columns: [], data: [] });
    expect(Reflect.get(inside(noColumns, 'cf-chart-empty-state'), 'heading')).toBe('Nothing to compare yet');
  });

  it('keys and reads the custom statuses, and falls back to the default statuses when the list is empty', async () => {
    const custom = await mountElement('cf-matrix-grid', {
      ...LINES,
      data: [{ row: 'a', column: 'x', status: 'ok' }],
      statuses: [{ key: 'ok', label: 'Fine', short: 'OK', tone: 'good', shape: 'circle' }],
    });
    expect(textsOf(custom, '.cf-legend__label')).toEqual(['Fine']);
    await press(inside(custom, '[part="plot"]'), 'ArrowRight');
    expect(live(custom)).toBe('Alpha, North: Fine');
    const empty = await mountElement('cf-matrix-grid', { ...LINES, data: DATA, statuses: [] });
    expect(textsOf(empty, '.cf-legend__label')).toEqual(['Implemented', 'Partly implemented', 'Not implemented', 'Not applicable']);
  });

  it('sends the event once for each move, and not when the key changes nothing or the data loses the cell', async () => {
    const host = await mountElement('cf-matrix-grid', { ...LINES, data: DATA });
    const plot = inside(host, '[part="plot"]');
    const told = heard(host, 'cf-point-focus');
    await press(plot, ['Home', 'Home', 'Tab', 'x']);
    expect(told).toHaveLength(1);
    await press(plot, 'End');
    expect(told).toHaveLength(2);
    await press(plot, 'Escape');
    expect([told.length, live(host)]).toEqual([2, '']);
  });

  it('reads the cell that the pointer is over, and none when the pointer is over a label', async () => {
    const host = await mountElement('cf-matrix-grid', { ...LINES, data: DATA });
    const area = inside(host, '.cf-chart-axis__hit');
    await point(area, 'pointermove', { clientX: 890, clientY: Number(area.getAttribute('height')) - 5 });
    expect(live(host)).toBe('Beta, South: No status');
    await point(area, 'pointermove', { clientX: 10, clientY: Number(area.getAttribute('height')) - 5 });
    expect(live(host)).toBe('');
  });

  it('turns the column labels to read upward when they do not fit, with no label over its neighbor', async () => {
    const columns = Array.from({ length: 30 }, (_, i) => ({ key: `c${i}`, label: `Requirement number ${i + 1}` }));
    const root = await drawChart('cf-matrix-grid', { rows: LINES.rows, columns, data: [] }, 400);
    const turned = [...root.querySelectorAll('.cf-chart-axis__category[transform]')];
    const places = turned.map((label) => Number(label.getAttribute('x')));
    expect(turned.length).toBeGreaterThan(1);
    expect(turned.length).toBeLessThan(30);
    expect(turned.every((label) => label.getAttribute('transform')?.startsWith('rotate(-90 '))).toBe(true);
    expect(Math.min(...places.slice(1).map((x, i) => x - (places[i] ?? 0)))).toBeGreaterThanOrEqual(13);
    const wide = await drawChart('cf-matrix-grid', { ...LINES, data: DATA });
    expect(wide.querySelectorAll('.cf-chart-axis__category[transform]')).toHaveLength(0);
  });

  checkReading(samples, { atEnd: 'stays', keepsPlaces: true });

  it('ignores a pointer move that arrives after the drawing was taken away because the chart has no width', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-matrix-grid', { ...LINES, data: DATA });
      await resize(600);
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
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['cf-matrix-grid', 'cf-matrix-grid__cell--active', 'cf-matrix-grid__shape--neutral'],
});
