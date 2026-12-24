import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './calendar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './calendar.samples.ts';

interface CalendarHost extends HTMLElement {
  value: string;
  start: string;
  end: string;
  reveal(date?: string): Promise<void>;
  focusDate(): Promise<void>;
}

const cell = (host: HTMLElement, date: string): HTMLElement => inside(host, `[data-date="${date}"]`);
const title = (host: HTMLElement): string => textsOf(host, '.cf-calendar__title')[0] ?? '';
const tabStops = (host: HTMLElement): string[] => allInside(host, '[tabindex="0"]').map((one) => one.dataset.date ?? '');

// The calendar of October 2026, where the 14th is a Wednesday, with a fixed today.
const october = (settings: Record<string, SettingValue> = {}): Promise<CalendarHost> =>
  mountElement<CalendarHost>('cf-calendar', { today: '2026-10-14', view: '2026-10', ...settings });

describe('calendar', () => {
  it('renders cf-calendar with its defaults', async () => {
    const host = await mount('<cf-calendar></cf-calendar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('moves the focus by day, week, month and year with the keys, and keeps one tab stop', async () => {
    const host = await october();
    expect(tabStops(host)).toEqual(['2026-10-14']);
    const steps: string[] = [];
    for (const [key, more] of [
      ['ArrowRight', {}],
      ['ArrowLeft', {}],
      ['ArrowDown', {}],
      ['ArrowUp', {}],
      ['Home', {}],
      ['End', {}],
      ['PageDown', {}],
      ['PageUp', {}],
      ['PageDown', { shiftKey: true }],
      ['PageUp', { shiftKey: true }],
    ] as const) {
      await press(cell(host, tabStops(host)[0] ?? ''), key, more);
      steps.push(tabStops(host).join(','));
    }
    expect(steps).toEqual([
      '2026-10-15',
      '2026-10-14',
      '2026-10-21',
      '2026-10-14',
      '2026-10-11',
      '2026-10-17',
      '2026-11-17',
      '2026-10-17',
      '2027-10-17',
      '2026-10-17',
    ]);
    expect(title(host)).toBe('October 2026');
  });

  it('starts the week on the day the language starts it, in the columns and for Home and End', async () => {
    const host = await mount('<cf-calendar lang="es" today="2026-10-14" view="2026-10"></cf-calendar>');
    expect(textsOf(host, '.cf-calendar__weekday')[0]).toBe('lun');
    const firstRow = allInside(host, 'tbody tr')[0];
    expect([...(firstRow?.children ?? [])].map((td) => (td as HTMLElement).dataset['date'] ?? '')).toEqual([
      '',
      '',
      '',
      '2026-10-01',
      '2026-10-02',
      '2026-10-03',
      '2026-10-04',
    ]);
    await press(cell(host, '2026-10-14'), 'Home');
    expect(tabStops(host)).toEqual(['2026-10-12']);
    await press(cell(host, '2026-10-12'), 'End');
    expect(tabStops(host)).toEqual(['2026-10-18']);
  });

  it('tells a screen reader the month after a month change, from the buttons and from the keys', async () => {
    const host = await october();
    expect(inside(host, '.cf-calendar__title').getAttribute('aria-live')).toBe('polite');
    expect(title(host)).toBe('October 2026');
    await click(inside(host, '[aria-label="Next month"]'));
    expect(title(host)).toBe('November 2026');
    await click(inside(host, '[aria-label="Previous month"]'));
    await click(inside(host, '[aria-label="Previous month"]'));
    expect(title(host)).toBe('September 2026');
    await press(cell(host, '2026-09-30'), 'ArrowRight');
    expect([title(host), tabStops(host)]).toEqual(['October 2026', ['2026-10-01']]);
  });

  it('chooses a date by click, Enter and Space, tells the page each time, and marks it selected', async () => {
    const host = await october();
    const chosen = heard(host, 'cf-select');
    await click(cell(host, '2026-10-20'));
    await press(cell(host, '2026-10-21'), 'Enter');
    await press(cell(host, '2026-10-22'), ' ');
    expect(chosen).toEqual([{ value: '2026-10-20' }, { value: '2026-10-21' }, { value: '2026-10-22' }]);
    expect([host.value, cell(host, '2026-10-22').getAttribute('aria-selected'), cell(host, '2026-10-20').getAttribute('aria-selected')]).toEqual([
      '2026-10-22',
      'true',
      'false',
    ]);
  });

  it('does not choose a date before the minimum, after the maximum, or that is disabled, and stops the focus at the limits', async () => {
    const host = await october({ min: '2026-10-10', max: '2026-10-20', isDateDisabled: (iso: string) => iso === '2026-10-15' });
    const chosen = heard(host, 'cf-select');
    for (const date of ['2026-10-09', '2026-10-15', '2026-10-21']) {
      await click(cell(host, date));
    }
    expect([chosen, host.value]).toEqual([[], '']);
    expect(cell(host, '2026-10-15').getAttribute('aria-disabled')).toBe('true');
    await press(cell(host, '2026-10-14'), 'PageDown');
    expect(tabStops(host)).toEqual(['2026-10-20']);
    await press(cell(host, '2026-10-20'), 'PageUp');
    expect(tabStops(host)).toEqual(['2026-10-10']);
    expect(inside<HTMLButtonElement>(host, '[aria-label="Previous month"]').disabled).toBe(true);
    expect(inside<HTMLButtonElement>(host, '[aria-label="Next month"]').disabled).toBe(true);
  });

  it('chooses a range: the first click starts it, the second ends it, an earlier click restarts it', async () => {
    const host = await october({ range: true });
    const chosen = heard(host, 'cf-select');
    await click(cell(host, '2026-10-10'));
    await click(cell(host, '2026-10-14'));
    await click(cell(host, '2026-10-05'));
    await click(cell(host, '2026-10-08'));
    await click(cell(host, '2026-10-12'));
    await click(cell(host, '2026-10-12'));
    expect(chosen.slice(4)).toEqual([
      { start: '2026-10-12', end: '' },
      { start: '2026-10-12', end: '2026-10-12' },
    ]);
    expect(chosen.slice(0, 4)).toEqual([
      { start: '2026-10-10', end: '' },
      { start: '2026-10-10', end: '2026-10-14' },
      { start: '2026-10-05', end: '' },
      { start: '2026-10-05', end: '2026-10-08' },
    ]);
    await click(cell(host, '2026-10-05'));
    await click(cell(host, '2026-10-08'));
    const marked = allInside(host, '[aria-selected="true"]').map((one) => one.dataset.date);
    expect(marked).toEqual(['2026-10-05', '2026-10-06', '2026-10-07', '2026-10-08']);
  });

  it('shows the month and the tab stop that reveal sets, and moves the focus into the grid with focusDate', async () => {
    const host = await october({ value: '2026-10-20' });
    await host.reveal('2027-02-09');
    await rendered();
    expect([title(host), tabStops(host)]).toEqual(['February 2027', ['2027-02-09']]);
    await host.reveal();
    await rendered();
    expect([title(host), tabStops(host)]).toEqual(['October 2026', ['2026-10-20']]);
    await host.focusDate();
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(cell(host, '2026-10-20'));
  });

  it('shows the months side by side, and ignores a date that is not a date', async () => {
    const host = await october({ months: 2 });
    expect(textsOf(host, '.cf-calendar__title')).toEqual(['October 2026', 'November 2026']);
    await host.reveal('not a date');
    expect(tabStops(host)).toEqual(['2026-10-14']);
  });

  it('starts at a view that is a month or a date, and shows one to three months whatever number is given', async () => {
    expect([title(await october({ view: '2027-02' })), title(await october({ view: '2027-03-09' }))]).toEqual(['February 2027', 'March 2027']);
    const shown = async (months: SettingValue): Promise<number> => textsOf(await october({ months }), '.cf-calendar__title').length;
    expect([await shown(3), await shown(9), await shown(0), await shown(-2), await shown('many')]).toEqual([3, 3, 1, 1, 1]);
  });

  it('previews the range up to the date under the pointer while the end is not chosen, and drops the preview when the pointer leaves', async () => {
    const host = await october({ range: true });
    const previewed = (): Array<string | undefined> =>
      allInside(host, '.cf-calendar__cell--range-start, .cf-calendar__cell--inside, .cf-calendar__cell--range-end').map((one) => one.dataset.date);
    await point(cell(host, '2026-10-12'), 'pointerover');
    expect(previewed()).toEqual([]);
    await click(cell(host, '2026-10-10'));
    await point(cell(host, '2026-10-12'), 'pointerover');
    expect(previewed()).toEqual(['2026-10-10', '2026-10-11', '2026-10-12']);
    await point(cell(host, '2026-10-12'), 'pointerleave');
    expect(previewed()).toEqual([]);
    await point(cell(host, '2026-10-08'), 'pointerover');
    expect(previewed()).toEqual([]);
  });

  it('goes to the month that a new view names after the person moved on, and keeps the month when the view is emptied', async () => {
    const host = await october();
    await click(inside(host, '[aria-label="Next month"]'));
    Reflect.set(host, 'view', '');
    await rendered();
    expect(title(host)).toBe('November 2026');
    Reflect.set(host, 'view', '2027-03');
    await rendered();
    expect(title(host)).toBe('March 2027');
  });
});

describe('calendar outside the days', () => {
  it('chooses nothing when a weekday heading is clicked or a key is pressed on it', async () => {
    const host = await october();
    const picks = heard(host, 'cf-select');
    const heading = inside(host, '[part="weekday"]');
    await click(heading);
    await press(heading, 'ArrowRight');
    expect([picks, tabStops(host)]).toEqual([[], ['2026-10-14']]);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-calendar__cell--preview'],
});
