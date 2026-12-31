import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './status-strip.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading, indexesOf, readKeys } from '../../../../spec-support/chart-reading.ts';
import { samples } from './status-strip.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';

type Settings = Parameters<typeof mountElement>[1];

const reading = (host: HTMLElement): string => textsOf(host, '[aria-live="polite"]').join('');
const plotOf = (host: HTMLElement): HTMLElement => inside(host, '[part="plot"]');
const names = (host: HTMLElement): readonly string[] => textsOf(host, 'svg .cf-chart-axis__category');
const strip = async (settings: Settings, width = 900): Promise<HTMLElement> =>
  (await drawChart('cf-status-strip', { ...settings }, width)).host as HTMLElement;
const OUTAGE = { start: '2026-10-02T02:10Z', end: '2026-10-02T04:25Z', status: 'outage', note: 'Database down.' };
const THREE_DAYS = { start: '2026-10-01', end: '2026-10-03' };

const range = (hour: number, status: string): { start: string; end: string; status: string } => ({
  start: `2026-10-02T0${hour}:00Z`,
  end: `2026-10-02T0${hour + 1}:00Z`,
  status,
});

const trail = (host: HTMLElement): readonly string[] => {
  const way = allInside(host, 'cf-breadcrumb')[0];
  return way ? (Reflect.get(way, 'trail') as Array<{ text: string }>).map(({ text }) => text) : [];
};

/** Which parts a strip draws: the legend, the hint, the blocks and the table. */
async function partsWith(settings: Record<string, boolean>): Promise<boolean[]> {
  const host = await mountElement('cf-status-strip', { ...THREE_DAYS, finest: 'hour', ...settings });
  return ['legend', 'hint', 'plot', 'table'].map((name) => allInside(host, `[part="${name}"]`).length > 0);
}

describe('status-strip', () => {
  it('renders cf-status-strip with its defaults', async () => {
    const host = await mount('<cf-status-strip></cf-status-strip>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays', keepsPlaces: true });
});

describe('the ranges of a status strip', () => {
  it('reads a day without a range as operational, and one with a range with its times and its note', async () => {
    const host = await mountElement('cf-status-strip', { ...THREE_DAYS, data: [OUTAGE] });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft']);
    expect(texts).toEqual([
      'October 1, 2026: Operational',
      'October 2, 2026: Outage. 2:10 a.m. to 4:25 a.m. UTC. Database down',
      'October 3, 2026: Operational',
      'October 2, 2026: Outage. 2:10 a.m. to 4:25 a.m. UTC. Database down',
    ]);
    expect(indexesOf(told)).toEqual([0, 1, 2, 1]);
  });

  it('shows the worst status of a day, names three ranges, and counts the others', async () => {
    const data = [range(1, 'maintenance'), range(2, 'degraded'), range(3, 'outage'), range(4, 'partial')];
    const host = await mountElement('cf-status-strip', { ...THREE_DAYS, data });
    const { texts } = await readKeys(host, ['Home', 'ArrowRight']);
    expect(texts[1]).toBe(
      'October 2, 2026: Outage. Outage. 3:00 a.m. to 4:00 a.m. UTC. Partial outage. 4:00 a.m. to 5:00 a.m. UTC. Degraded. 2:00 a.m. to 3:00 a.m. UTC. and 1 more',
    );
  });

  it('takes a time in another zone, a range over several days, and one that still goes on', async () => {
    const data = [
      { start: '2026-10-01T23:30-02:00', end: '2026-10-02T06:00Z', status: 'degraded' },
      { start: '2026-10-02', end: '2026-10-03', status: 'maintenance' },
      { start: '2026-10-03T10:00Z', status: 'partial' },
    ];
    const host = await mountElement('cf-status-strip', { ...THREE_DAYS, data });
    expect(textsOf(host, 'tbody tr')).toEqual([
      'October 2, 2026October 3, 2026MaintenanceNone',
      'October 2, 2026, 1:30 a.m. UTCOctober 2, 2026, 6:00 a.m. UTCDegradedNone',
      'October 3, 2026, 10:00 a.m. UTCOngoingPartial outageNone',
    ]);
    const { texts } = await readKeys(host, ['End']);
    expect(texts[0]).toContain('Partial outage. Since October 3, 2026, 10:00 a.m. UTC');
    expect(texts[0]).toContain('Maintenance. October 2, 2026 to October 3, 2026');
  });

  it('has one row in the table, for the whole period, when nothing went wrong', async () => {
    const host = await mountElement('cf-status-strip', THREE_DAYS);
    expect(textsOf(host, 'tbody tr')).toEqual(['October 1, 2026October 3, 2026OperationalNone']);
  });

  it('leaves out a range that has no time or ends before it starts, and reads an unknown status as "No data"', async () => {
    const data = [
      { start: 'soon', end: '2026-10-02', status: 'outage' },
      { start: '2026-10-03', end: '2026-10-01', status: 'outage' },
      { start: '2026-10-02', end: '2026-10-02', status: 'toString' },
    ];
    const host = await mountElement('cf-status-strip', { ...THREE_DAYS, data });
    expect((await readKeys(host, ['Home', 'ArrowRight', 'ArrowRight'])).texts).toEqual([
      'October 1, 2026: Operational',
      'October 2, 2026: No data. October 2, 2026',
      'October 3, 2026: Operational',
    ]);
    expect(textsOf(host, '.cf-legend__label').at(-1)).toBe('No data');
  });

  it('shows the statuses that the page uses, in its order, and no range of another one', async () => {
    const host = await mountElement('cf-status-strip', {
      ...THREE_DAYS,
      statuses: ['outage', 'operational'],
      data: [{ ...OUTAGE, status: 'degraded' }],
    });
    expect(textsOf(host, '.cf-legend__label')).toEqual(['Outage', 'Operational']);
    expect((await readKeys(host, ['Home', 'ArrowRight'])).texts[1]).toBe('October 2, 2026: Operational');
  });

  it('starts with the first range and ends with the last when the page gives no period, and shows the empty state without any', async () => {
    const host = await mountElement('cf-status-strip', { data: [OUTAGE, { start: '2026-10-05', end: '2026-10-05', status: 'degraded' }] });
    expect((await readKeys(host, ['Home', 'End'])).texts).toEqual([
      'October 2, 2026: Outage. 2:10 a.m. to 4:25 a.m. UTC. Database down',
      'October 5, 2026: Degraded. October 5, 2026',
    ]);
    const none = await mountElement('cf-status-strip', { emptyHeading: 'Nothing yet' });
    expect([allInside(none, '[part="plot"]').length, Reflect.get(inside(none, 'cf-empty-state'), 'heading')]).toEqual([0, 'Nothing yet']);
  });
});

describe('the step of a status strip', () => {
  const YEAR = { start: '2026-01-01', end: '2026-12-31', data: [OUTAGE] };

  it.each([
    ['year', { start: '2025-06-01', end: '2026-12-31' }, ['2025', '2026']],
    ['month', YEAR, ['January 2026', 'December 2026']],
    ['week', { start: '2026-10-01', end: '2026-10-31' }, ['October 1, 2026 to October 3, 2026', 'October 25, 2026 to October 31, 2026']],
    ['day', YEAR, ['January 1, 2026', 'December 31, 2026']],
    ['hour', THREE_DAYS, ['October 1, 2026, 12:00 a.m. UTC', 'October 3, 2026, 11:00 p.m. UTC']],
    ['minute', { start: '2026-10-02', end: '2026-10-02' }, ['October 2, 2026, 12:00 a.m. UTC', 'October 2, 2026, 11:59 p.m. UTC']],
    ['minute: too many blocks, so hours', { ...THREE_DAYS, step: 'minute' }, ['October 1, 2026, 12:00 a.m. UTC', 'October 3, 2026, 11:00 p.m. UTC']],
  ])('%s: names its first and its last block', async (step, settings, expected) => {
    const host = await mountElement('cf-status-strip', { step, ...settings });
    const { texts } = await readKeys(host, ['Home', 'End']);
    expect(texts.map((text) => text.split(': ')[0])).toEqual(expected);
  });

  it('goes to more rows when one row would put the days closer than 8 px, and reads them by the row with the arrows and the pointer', async () => {
    const host = await strip({ start: '2026-10-01', end: '2026-10-25' }, 100);
    const hit = inside(host, '.cf-chart-axis__hit');
    const over = async (clientX: number, clientY: number): Promise<string> => {
      await point(hit, 'pointermove', { clientX, clientY });
      return reading(host);
    };
    // Three rows, of 9, 9 and 7 days: the place after the last day holds nothing.
    expect(names(host)).toEqual(['Oct 1', 'Oct 9', 'Oct 10', 'Oct 18', 'Oct 19', 'Oct 25']);
    expect([await over(4, 5), await over(4, 71), await over(99, 5), await over(99, 137), await over(50, 500)]).toEqual([
      'October 1, 2026: Operational',
      'October 10, 2026: Operational',
      'October 9, 2026: Operational',
      '',
      '',
    ]);
    expect((await readKeys(host, ['Home', 'ArrowDown', 'ArrowUp'])).texts).toEqual([
      'October 1, 2026: Operational',
      'October 10, 2026: Operational',
      'October 1, 2026: Operational',
    ]);
  });

  it('draws a day by minute as 24 low rows of an hour, each with its time before it', async () => {
    const host = await strip({ start: '2026-10-02', end: '2026-10-02', step: 'minute', data: [OUTAGE] });
    expect([names(host).length, names(host)[0], names(host)[13]]).toEqual([24, '12:00 a.m.', '1:00 p.m.']);
    await point(inside(host, '.cf-chart-axis__hit'), 'pointermove', { clientX: 899, clientY: 2 * 18 + 5 });
    expect(reading(host)).toBe('October 2, 2026, 2:59 a.m. UTC: Outage. 2:10 a.m. to 4:25 a.m. UTC. Database down');
    // One path for each status and one for the tint behind the outage, not one mark for each of the 1,440 minutes.
    expect(allInside(host, 'svg.cf-chart-axis__svg path')).toHaveLength(3);
  });

  it('names the day as well when hours of several days are in low rows', async () => {
    const host = await strip({ start: '2026-10-01', end: '2026-10-10', step: 'hour' }, 300);
    expect(names(host).slice(0, 2)).toEqual(['Oct 1, 12:00 a.m.', 'Oct 1, 12:00 p.m.']);
  });
});

describe('a block that opens', () => {
  const MONTH = { start: '2026-10-01', end: '2026-10-31', data: [OUTAGE], finest: 'minute' };

  it('opens a day into its hours and an hour into its minutes with Enter, tells the page, and leads back', async () => {
    const host = await strip(MONTH);
    const told = heard(host, 'cf-open');
    await press(plotOf(host), ['Home', 'ArrowRight', 'Enter']);
    expect(trail(host)).toEqual(['October 1, 2026 to October 31, 2026', 'October 2, 2026']);
    await press(plotOf(host), ['Home', 'ArrowRight', 'ArrowRight', 'Enter']);
    expect(trail(host).at(-1)).toBe('October 2, 2026, 2:00 a.m. UTC');
    expect(allInside(host, '[part="hint"]')).toHaveLength(0);
    // A minute does not open.
    await press(plotOf(host), ['Home', 'Enter']);
    const back = document.createElement('a');
    back.href = '#level-1';
    inside(host, 'cf-breadcrumb').append(back);
    await point(back, 'click', {});
    expect(told).toEqual([
      { path: ['2026-10-02'], start: '2026-10-02', end: '2026-10-03T00:00Z', step: 'hour' },
      { path: ['2026-10-02', '2026-10-02T02:00Z'], start: '2026-10-02T02:00Z', end: '2026-10-02T03:00Z', step: 'minute' },
      { path: ['2026-10-02'], start: '2026-10-02', end: '2026-10-03T00:00Z', step: 'hour' },
    ]);
  });

  it('opens with a click, and goes no further than the finest step', async () => {
    const host = await strip({ ...MONTH, step: 'month', finest: 'day' });
    const hit = inside(host, '.cf-chart-axis__hit');
    await point(hit, 'click', { clientX: 10, clientY: 5 });
    await point(hit, 'click', { clientX: 10, clientY: 5 });
    expect(Reflect.get(host, 'path')).toEqual(['2026-10-01']);
    expect(reading(host)).toBe('October 1, 2026: Operational');
  });

  it('shows the period that the page opens, and the last one that exists when a part of the path does not', async () => {
    const host = await strip({ ...MONTH, path: ['2026-10-02', '2027-01-01'] });
    expect(trail(host).at(-1)).toBe('October 2, 2026');
    Reflect.set(host, 'path', []);
    await rendered();
    expect([trail(host), allInside(host, '[part="hint"]').length]).toEqual([[], 1]);
  });
});

describe('a status strip that has no width', () => {
  it('draws no strip when its width is zero, and ignores a pointer move that arrives after the drawing was taken away', async () => {
    const resize = mockResizes();
    try {
      const host = await mountElement('cf-status-strip', THREE_DAYS);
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

  it('draws its blocks alone, or its legend alone, for a page with several strips', async () => {
    expect(await partsWith({})).toEqual([true, true, true, true]);
    expect(await partsWith({ hideLegend: true, hideTable: true })).toEqual([false, false, true, false]);
    expect(await partsWith({ legendOnly: true })).toEqual([true, false, false, false]);
  });

  it('keeps the way back when its blocks stand alone', async () => {
    const host = await mountElement('cf-status-strip', { ...THREE_DAYS, finest: 'hour', hideLegend: true, path: ['2026-10-01'] });
    expect(allInside(host, '[part="breadcrumb"]')).toHaveLength(1);
  });

  it('keeps the day the reader is on when a key that moves nothing is pressed', async () => {
    const host = await mountElement('cf-status-strip', THREE_DAYS);
    await press(plotOf(host), ['Home', 'x']);
    expect(reading(host)).toBe('October 1, 2026: Operational');
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['breadcrumb', 'tooltip'],
  settings: ['emptyHeading', 'emptyText', 'finest', 'format', 'size', 'step', 'unit'],
  classes: ['cf-status-strip', 'cf-status-strip__active'],
});
