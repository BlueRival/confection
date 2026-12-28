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

const option = (host: HTMLElement, date: string, kind = 'month'): HTMLElement => inside(host, `[data-kind="${kind}"][data-choose="${date}"]`);
const openTitle = (host: HTMLElement, index = 0): HTMLElement => inside(host, `[data-title="${index}"]`);
const focused = (host: HTMLElement): string => {
  const { choose, date, title: number } = (host.shadowRoot?.activeElement as HTMLElement | null)?.dataset ?? {};
  return choose ?? date ?? number ?? '';
};

describe('calendar, the choice of a month and a year', () => {
  it('reaches a date 30 years back in four clicks', async () => {
    const host = await october();
    const chosen = heard(host, 'cf-select');
    await click(openTitle(host));
    await click(option(host, '1996-10-01', 'year'));
    expect(title(host)).toBe('October 1996');
    await click(option(host, '1996-03-01'));
    expect([title(host), allInside(host, '[data-choose]').length]).toEqual(['March 1996', 0]);
    await click(cell(host, '1996-03-17'));
    expect(chosen).toEqual([{ value: '1996-03-17' }]);
  });

  it('opens with the focus on the month, moves with the keys, and goes on to the days', async () => {
    const host = await october();
    await click(openTitle(host));
    expect([focused(host), openTitle(host).getAttribute('aria-expanded')]).toEqual(['2026-10-01', 'true']);
    await press(option(host, '2026-10-01'), 'ArrowUp');
    expect(focused(host)).toBe('2026-08-01');
    await press(option(host, '2026-10-01', 'year'), 'PageUp');
    await press(option(host, '2016-10-01', 'year'), 'Enter');
    expect([title(host), focused(host)]).toEqual(['October 2016', '2016-10-01']);
    await press(option(host, '2016-08-01'), ' ');
    expect([title(host), focused(host), tabStops(host)]).toEqual(['August 2016', '2016-08-01', ['2016-08-01']]);
  });

  it('closes with Escape or the title and changes nothing, and Escape does not reach the popup around it', async () => {
    const host = await october();
    const keys = heard(document.body, 'keydown');
    await click(openTitle(host));
    await press(option(host, '2026-10-01'), 'Escape');
    expect([title(host), focused(host), allInside(host, '[data-choose]').length, keys]).toEqual(['October 2026', '0', 0, []]);
    await click(openTitle(host));
    await click(openTitle(host));
    expect(openTitle(host).getAttribute('aria-expanded')).toBe('false');
  });

  it('offers no month or year outside the limits, and goes to the nearest month when a year leaves none', async () => {
    const host = await october({ min: '2024-03-15', max: '2026-10-20' });
    await click(openTitle(host));
    expect(textsOf(host, '[data-kind="year"]')).toEqual(['2024', '2025', '2026']);
    expect(option(host, '2026-11-01').getAttribute('aria-disabled')).toBe('true');
    await click(option(host, '2026-11-01'));
    await click(option(host, '2026-01-01'));
    await click(openTitle(host));
    await click(option(host, '2024-01-01', 'year'));
    expect(title(host)).toBe('March 2024');
    await click(option(host, '2024-03-01'));
    expect(tabStops(host)).toEqual(['2024-03-15']);
  });

  it('changes the month whose title was opened when several are side by side', async () => {
    const host = await october({ months: 2 });
    await click(openTitle(host, 1));
    await click(option(host, '2026-05-01'));
    expect(textsOf(host, '.cf-calendar__title')).toEqual(['April 2026', 'May 2026']);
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
  // The choice shows after a click on the title.
  classes: [
    'cf-calendar__cell--preview',
    'cf-calendar__choice',
    'cf-calendar__month-options',
    'cf-calendar__option',
    'cf-calendar__option--now',
    'cf-calendar__year-options',
  ],
  parts: ['choice', 'month-option', 'year-option'],
});
