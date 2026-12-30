import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './status-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './status-strip.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';

describe('status-strip', () => {
  it('renders cf-status-strip with its defaults', async () => {
    const host = await mount('<cf-status-strip></cf-status-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays' });
});

describe('status-strip by a person', () => {
  const DATA = [
    { label: '2026-10-01', status: 'operational', note: '' },
    { label: '2026-10-02', status: 'outage', note: 'Database down' },
    { label: '2026-10-03', status: 'unknown-word' },
  ];

  it('reads each day with its status and note, an unknown status as "No data", and tells the page once for each move', async () => {
    const host = await mountElement('cf-status-strip', { data: DATA });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual([
      'October 1, 2026: Operational',
      'October 2, 2026: Outage. Database down',
      'October 3, 2026: No data',
      'October 2, 2026: Outage. Database down',
    ]);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1]);
  });

  it('writes the table with one row for each day, in order, with the status and the note', async () => {
    const host = await mountElement('cf-status-strip', { data: DATA });
    expect(textsOf(host, 'tbody tr')).toEqual(['October 1, 2026OperationalNone', 'October 2, 2026OutageDatabase down', 'October 3, 2026No dataNone']);
  });

  it('goes to more rows when one row would put the days closer than 8 px, and reads them by the row with the arrows and the pointer', async () => {
    const days = Array.from({ length: 25 }, (_, i) => ({ label: `2026-10-${String(i + 1).padStart(2, '0')}`, status: 'operational' }));
    const host = (await drawChart('cf-status-strip', { data: days }, 100)).host as HTMLElement;
    const reading = (): string => textsOf(host, '[aria-live="polite"]').join('');
    const hit = inside(host, '.cf-chart-axis__hit');
    const over = async (clientX: number, clientY: number): Promise<string> => {
      await point(hit, 'pointermove', { clientX, clientY });
      return reading();
    };
    expect(textsOf(host, 'svg .cf-chart-axis__category')).toEqual(['Oct 1', 'Oct 13', 'Oct 14', 'Oct 25']);
    // Two rows of 13 and 12 days: the place after the last day holds nothing.
    const secondRow = Number(hit.getAttribute('height')) - 5;
    expect([await over(4, 5), await over(4, secondRow), await over(99, secondRow), await over(99, 5), await over(50, 500)]).toEqual([
      'October 1, 2026: Operational',
      'October 14, 2026: Operational',
      '',
      'October 13, 2026: Operational',
      '',
    ]);
    expect((await readKeys(host, ['Home', 'ArrowDown', 'ArrowUp'])).texts).toEqual([
      'October 1, 2026: Operational',
      'October 14, 2026: Operational',
      'October 1, 2026: Operational',
    ]);
  });
});

const reading = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');

describe('a status strip that has no width', () => {
  const days = [1, 2, 3].map((d) => ({ label: `2026-10-0${d}`, status: 'operational' }));

  it('draws no strip when its width is zero, and ignores a pointer move that arrives after the drawing was taken away', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-status-strip', { data: days });
      await resize(400);
      const area = inside(host, '.cf-chart-axis__hit');
      await resize(0);
      expect(allInside(host, '.cf-chart-axis__svg')).toHaveLength(0);
      await point(area, 'pointermove', { clientX: 10, clientY: 5 });
      expect(reading(host)).toBe('');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('keeps the day the reader is on when a key that moves nothing is pressed', async () => {
    const host = await mountElement('cf-status-strip', { data: days });
    const plot = inside(host, '[part="plot"]');
    await press(plot, 'Home');
    expect(reading(host)).toBe('October 1, 2026: Operational');
    await press(plot, 'x');
    expect(reading(host)).toBe('October 1, 2026: Operational');
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['cf-status-strip', 'cf-status-strip__active'],
});
