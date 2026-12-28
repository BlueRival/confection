import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './date-range-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { allInside, click, enter, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './date-range-picker.samples.ts';

interface RangeHost extends HTMLElement {
  start: string;
  end: string;
  open: boolean;
  preset: string;
  max: string;
  show(which?: 'start' | 'end'): Promise<void>;
  close(options?: { restoreFocus?: boolean }): Promise<void>;
  formResetCallback(): void;
  validate(options?: { focus?: boolean }): Promise<boolean>;
  getProblems(): Promise<{ start: string; end: string }>;
}

// A range picker with a fixed today, and the parts of it that a person uses.
async function range(settings: Record<string, SettingValue> = {}): Promise<{ host: RangeHost; start: HTMLInputElement; end: HTMLInputElement }> {
  const host = await mountElement<RangeHost>('cf-date-range-picker', { label: 'Stay', today: '2026-10-14', ...settings });
  return { host, start: inside<HTMLInputElement>(host, '#start'), end: inside<HTMLInputElement>(host, '#end') };
}

const day = (host: HTMLElement, date: string): HTMLElement => inside(inside(host, 'cf-calendar'), `[data-date="${date}"]`);
// Chooses a date in the calendar with Enter, as the keyboard does.
const choose = (host: HTMLElement, date: string): Promise<KeyboardEvent> => press(day(host, date), 'Enter');
const errorsOf = (host: HTMLElement): string[] => textsOf(host, '.cf-inline-validation-message');
const presetButton = (host: HTMLElement, label: string): HTMLElement =>
  present(allInside(host, '.cf-date-range-picker__presets button').find((button) => button.textContent === label));
const hint = (host: HTMLElement): string => (textsOf(host, '#hint')[0] ?? '').replace(/\s+/g, ' ');
const status = (host: HTMLElement): string => textsOf(host, '[role="status"]')[0] ?? '';

const PRESETS = 'last-7-days this-month last-month last-fiscal-year';

describe('the ready ranges of the date range picker', () => {
  it('set the dates of the chosen one, tell the page once, close, and say the range in words with its name', async () => {
    const { host, start, end } = await range({ presets: PRESETS, name: 'stay' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await host.show();
    await rendered();
    expect(textsOf(host, '.cf-date-range-picker__presets button')).toEqual(['Last 7 days', 'This month', 'Last month', 'Last fiscal year']);
    expect(host.shadowRoot?.activeElement).toBe(presetButton(host, 'Last 7 days'));
    await click(presetButton(host, 'This month'));
    expect([host.preset, host.start, host.end, start.value, end.value, host.open]).toEqual([
      'this-month',
      '2026-10-01',
      '2026-10-14',
      '10/01/2026',
      '10/14/2026',
      false,
    ]);
    expect([...(internalsOf(host).value as FormData).values()]).toEqual(['2026-10-01', '2026-10-14']);
    expect([inputs.length, changes.length, hint(host)]).toEqual([1, 1, 'October 1, 2026 to October 14, 2026 (this month)']);
    expect(host.shadowRoot?.activeElement).toBe(allInside(host, '.cf-date-picker__button')[0]);
    await host.show();
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(presetButton(host, 'This month'));
    expect(presetButton(host, 'This month').getAttribute('aria-pressed')).toBe('true');
  });

  it('give way to dates that the user types or chooses, and to dates that the page sets', async () => {
    const { host, start } = await range({ presets: PRESETS, preset: 'last-month' });
    expect([host.start, host.end, hint(host)]).toEqual(['2026-09-01', '2026-09-30', 'September 2026 (last month)']);
    await enter(start, '9/2/2026');
    expect([host.preset, host.start]).toEqual(['', '2026-09-02']);
    host.preset = 'this-month';
    await rendered();
    expect([host.start, host.end]).toEqual(['2026-10-01', '2026-10-14']);
    host.start = '2026-10-05';
    await rendered();
    expect([host.preset, host.start, host.end]).toEqual(['', '2026-10-05', '2026-10-14']);
  });

  it('come back when the calendar is closed before an end date is chosen, and with a reset of the form', async () => {
    const { host, end } = await range({ presets: PRESETS, preset: 'this-month' });
    await host.show();
    await choose(host, '2026-10-08');
    expect([host.preset, host.start, host.end]).toEqual(['', '2026-10-08', '']);
    await host.close();
    expect([host.preset, host.start, host.end]).toEqual(['this-month', '2026-10-01', '2026-10-14']);
    await enter(end, '10/12/2026');
    host.formResetCallback();
    await rendered();
    expect([host.preset, host.start, host.end, end.value]).toEqual(['this-month', '2026-10-01', '2026-10-14', '10/14/2026']);
  });

  it('are not available when they go over a limit of the picker', async () => {
    const { host } = await range({ presets: PRESETS, min: '2026-09-01', maxDays: 20 });
    const states = allInside(host, '.cf-date-range-picker__presets button').map((button) => button.hasAttribute('disabled'));
    expect(states).toEqual([false, false, true, true]);
  });
});

describe('date-range-picker', () => {
  it('renders cf-date-range-picker with its defaults', async () => {
    const host = await mount('<cf-date-range-picker></cf-date-range-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('takes the typed dates as the start and the end, tells the page, and submits both under the names', async () => {
    const { host, start, end } = await range({ name: 'stay' });
    const inputs = heard(host, 'input');
    await enter(start, '10/20/2026');
    await enter(end, '10/25/2026');
    expect([host.start, host.end, start.value, end.value, inputs.length]).toEqual(['2026-10-20', '2026-10-25', '10/20/2026', '10/25/2026', 2]);
    expect([...(internalsOf(host).value as FormData).entries()]).toEqual([
      ['stay-start', '2026-10-20'],
      ['stay-end', '2026-10-25'],
    ]);
    const named = await range({ startName: 'from', endName: 'to', start: '2026-11-02', end: '2026-11-20' });
    expect([...(internalsOf(named.host).value as FormData).keys()]).toEqual(['from', 'to']);
  });

  it('says what is wrong after the control is left: a wrong date, an end before the start, a range that is too long', async () => {
    const { host, start, end } = await range({ min: '2026-10-10', maxDays: 7 });
    await enter(start, '13/45/2026');
    expect(errorsOf(host)).toEqual([]);
    await leave(start);
    expect(errorsOf(host)).toEqual(['Error: Enter a real date in the format MM/DD/YYYY, for example 07/01/2026']);
    await enter(start, '10/20/2026');
    await enter(end, '10/19/2026');
    expect(errorsOf(host)).toEqual(['Error: The end date must be on or after the start date']);
    expect(internalsOf(host).validationMessage).toBe('The end date must be on or after the start date');
    await enter(end, '10/27/2026');
    expect(errorsOf(host)).toEqual(['Error: The range cannot be longer than 7 days. Choose a shorter range.']);
    await enter(end, '10/26/2026');
    await enter(start, '10/09/2026');
    expect([errorsOf(host), host.start]).toEqual([['Error: Enter a date on or after 10/10/2026'], '']);
    await enter(start, '10/20/2026');
    expect([errorsOf(host), internalsOf(host).validationMessage]).toEqual([[], '']);
  });

  it('shows the message of the latest date instead of the default one', async () => {
    const { host, end } = await range({ max: '2026-10-30', maxMessage: 'Choose an end in October' });
    await enter(end, '11/02/2026');
    await leave(end);
    expect(errorsOf(host)).toEqual(['Error: Choose an end in October']);
  });

  it('validates with its method: shows the problems, moves the focus to the first one, and answers whether the range is acceptable', async () => {
    const { host, start, end } = await range({ required: true });
    expect(internalsOf(host).validationMessage).toBe('Enter a start date and an end date');
    expect(await host.getProblems()).toEqual({ start: '', end: '' });
    expect(await host.validate({ focus: false })).toBe(false);
    await rendered();
    expect(await host.getProblems()).toEqual({
      start: 'Enter a start date in the format MM/DD/YYYY, for example 07/01/2026',
      end: 'Enter an end date in the format MM/DD/YYYY, for example 07/01/2026',
    });
    expect(errorsOf(host)).toHaveLength(2);
    await host.validate();
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(start);
    await enter(start, '10/20/2026');
    await host.validate();
    await rendered();
    expect(host.shadowRoot?.activeElement).toBe(end);
    await enter(end, '10/21/2026');
    expect([await host.validate(), internalsOf(host).validationMessage, errorsOf(host)]).toEqual([true, '', []]);
  });

  it('opens from the field that Alt+Arrow Down is pressed in, moves the focus into the calendar, and closes with Escape and the focus on that button', async () => {
    const { host, end } = await range({ start: '2026-10-20', end: '2026-10-22' });
    const endButton = inside(host, '.cf-date-range-picker__item--end .cf-date-picker__button');
    await press(end, 'ArrowDown');
    expect(host.open).toBe(false);
    await press(end, 'ArrowDown', { altKey: true });
    await rendered();
    expect([host.open, endButton.getAttribute('aria-expanded'), inside(host, 'cf-calendar').shadowRoot?.activeElement]).toEqual([
      true,
      'true',
      day(host, '2026-10-20'),
    ]);
    await press(inside(host, 'cf-calendar'), 'Escape');
    expect([host.open, host.shadowRoot?.activeElement]).toEqual([false, endButton]);
  });

  it('chooses a range in the calendar: the first date sets the start and keeps it open, the second sets the end, tells the page once, and closes', async () => {
    const { host, start, end } = await range();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await click(inside(host, '.cf-date-range-picker__item--start .cf-date-picker__button'));
    expect(status(host)).toBe('Choose a start date, then an end date.');
    await choose(host, '2026-10-20');
    expect([host.start, host.end, start.value, host.open, inputs.length, changes.length]).toEqual(['2026-10-20', '', '10/20/2026', true, 1, 0]);
    expect(status(host)).toBe('Start date October 20, 2026. Choose an end date.');
    await choose(host, '2026-10-24');
    expect([host.start, host.end, end.value, host.open, inputs.length, changes.length]).toEqual([
      '2026-10-20',
      '2026-10-24',
      '10/24/2026',
      false,
      2,
      1,
    ]);
    expect(internalsOf(host).value).toBeNull();
  });

  it('keeps its dates when it is told to close while it is already closed', async () => {
    const { host } = await range({ start: '2026-10-05', end: '2026-10-08' });
    await host.close();
    expect([host.open, host.start, host.end]).toEqual([false, '2026-10-05', '2026-10-08']);
  });

  it('puts the dates back when it closes before an end date is chosen, and does not open when it is disabled', async () => {
    const { host, start } = await range({ start: '2026-10-05', end: '2026-10-08' });
    await host.show();
    await choose(host, '2026-10-20');
    expect([host.start, host.end]).toEqual(['2026-10-20', '']);
    await host.close();
    await rendered();
    expect([host.start, host.end, start.value, host.open]).toEqual(['2026-10-05', '2026-10-08', '10/05/2026', false]);
    const off = await range({ disabled: true });
    await off.host.show('end');
    expect(off.host.open).toBe(false);
  });

  it('submits the form when Enter is pressed in a field, and a form reset puts back the dates it started with', async () => {
    const form = await mount<HTMLFormElement>(
      '<form><cf-date-range-picker label="Stay" start="2026-10-20" end="2026-10-25"></cf-date-range-picker></form>',
    );
    const host = inside<RangeHost>(form, 'cf-date-range-picker');
    await rendered();
    const submit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const start = inside<HTMLInputElement>(host, '#start');
    await press(start, 'Enter');
    expect(submit).toHaveBeenCalledTimes(1);
    await enter(start, '11/01/2026');
    await enter(inside<HTMLInputElement>(host, '#end'), '11/05/2026');
    expect([host.start, host.end]).toEqual(['2026-11-01', '2026-11-05']);
    host.formResetCallback();
    await rendered();
    expect([host.start, host.end, start.value]).toEqual(['2026-10-20', '2026-10-25', '10/20/2026']);
    const empty = await range();
    await enter(empty.start, 'soon');
    empty.host.formResetCallback();
    await rendered();
    expect(empty.start.value).toBe('');
  });

  it('tells the page of a change when a field is committed', async () => {
    const { host, start } = await range();
    const changes = heard(host, 'change');
    await send(start, new Event('change', { bubbles: true }));
    expect(changes).toHaveLength(1);
  });

  it('takes back its dates when the browser restores the form, and keeps them when the state holds no dates', async () => {
    const saved = await range({ name: 'stay', start: '2026-10-20', end: '2026-10-25' });
    const { host, start, end } = await range({ name: 'stay', start: '2026-11-02', end: '2026-11-20' });
    await restoreForm(host, saved.host);
    const sent = [...(internalsOf(host).value as FormData).entries()];
    expect([host.start, host.end, start.value, end.value, sent]).toEqual([
      '2026-10-20',
      '2026-10-25',
      '10/20/2026',
      '10/25/2026',
      [
        ['stay-start', '2026-10-20'],
        ['stay-end', '2026-10-25'],
      ],
    ]);
    await restoreForm(host, '2026-11-02');
    expect([host.start, host.end]).toEqual(['2026-10-20', '2026-10-25']);
  });

  it('closes when a press lands outside, and when the button that opened it is clicked again', async () => {
    const { host } = await range();
    await host.show('start');
    await rendered();
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
    await click(inside(host, '.cf-date-picker__button'));
    expect(host.open).toBe(true);
    await click(inside(host, '.cf-date-picker__button'));
    expect(host.open).toBe(false);
  });

  it('closes when the focus moves to another element of the page, and stays open when the focus goes to nothing, as when a screen reader moves on', async () => {
    const { host, start } = await range();
    await host.show('start');
    await leave(start);
    expect(host.open).toBe(true);
    await leave(start, document.body);
    expect(host.open).toBe(false);
  });

  it('names each button with its date, and opens the calendar from the end button', async () => {
    const { host } = await range({ start: '2026-10-20', end: '2026-10-25' });
    const buttons = allInside(host, '.cf-date-picker__button');
    expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual(['Choose start date, October 20, 2026', 'Choose end date, October 25, 2026']);
    await click(present(buttons[1]));
    expect([host.open, present(buttons[1]).getAttribute('aria-expanded'), present(buttons[0]).getAttribute('aria-expanded')]).toEqual([
      true,
      'true',
      'true',
    ]);
  });

  it('closes with the Close button, which puts the focus back on the calendar button and changes nothing', async () => {
    const { host } = await range();
    await host.show();
    await rendered();
    expect(host.open).toBe(true);
    await click(inside(host, '.cf-date-picker__footer button'));
    expect([host.open, host.start, host.end, host.shadowRoot?.activeElement?.className]).toEqual([false, '', '', 'cf-date-picker__button']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['endName', 'example', 'maxMessage', 'min', 'name', 'presets', 'startName', 'timeZone', 'value'],
});
