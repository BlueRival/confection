import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './date-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, click, enter, heard, inside, leave, point, press, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './date-picker.samples.ts';

interface PickerHost extends HTMLElement {
  getProblem(): Promise<string>;
  formResetCallback(): void;
  value: string;
  open: boolean;
  show(): Promise<void>;
  close(options?: { restoreFocus?: boolean }): Promise<void>;
}

// A date picker with a fixed today, and the parts of it that a person uses.
async function picker(settings: Record<string, SettingValue> = {}): Promise<{ host: PickerHost; field: HTMLInputElement; button: HTMLElement }> {
  const host = await mountElement<PickerHost>('cf-date-picker', { label: 'Due', today: '2026-10-14', ...settings });
  return { host, field: inside<HTMLInputElement>(host, 'input'), button: inside(host, '.cf-date-picker__button') };
}

const day = (host: HTMLElement, date: string): HTMLElement => inside(inside(host, 'cf-calendar'), `[data-date="${date}"]`);
const errorOf = (host: HTMLElement): string => textsOf(host, '.cf-inline-validation-message')[0] ?? '';

describe('date-picker', () => {
  it('renders cf-date-picker with its defaults', async () => {
    const host = await mount('<cf-date-picker></cf-date-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('tells another element what is wrong before it shows it, and a form reset clears text that is not a date', async () => {
    const { host, field } = await picker();
    const problem = async (): Promise<string> => host.getProblem();
    await enter(field, '13/45/2026');
    expect(await problem()).toBe('Enter a real date in the format MM/DD/YYYY, for example 07/01/2026');
    expect(textsOf(host, '.cf-inline-validation-message')).toEqual([]);
    await send(field, new Event('change', { bubbles: true }));
    expect(textsOf(host, '.cf-inline-validation-message')).toHaveLength(1);
    host.formResetCallback();
    await rendered();
    expect([field.value, await problem(), textsOf(host, '.cf-inline-validation-message')]).toEqual(['', '', []]);
  });

  it('takes the typed date as the value, tells the page, and does not rewrite what was typed', async () => {
    const { host, field } = await picker();
    const inputs = heard(host, 'input');
    await enter(field, '10/20/2026');
    expect([host.value, internalsOf(host).value, field.value, inputs.length]).toEqual(['2026-10-20', '2026-10-20', '10/20/2026', 1]);
    await enter(field, '1/2/2027');
    expect([host.value, field.value]).toEqual(['2027-01-02', '1/2/2027']);
  });

  it('writes the date in the format of the page once the field is left, and in words in the hint, so a wrong reading is seen', async () => {
    const { host, field } = await picker({ hint: 'Pick a weekday.' });
    const hint = (): string => (textsOf(host, '#hint')[0] ?? '').replace(/\s+/g, ' ');
    expect(hint()).toBe('Pick a weekday. Use the format MM/DD/YYYY, for example 07/01/2026.');
    await enter(field, '3 april 26');
    expect([field.value, host.value, hint()]).toEqual([
      '3 april 26',
      '2026-04-03',
      'Pick a weekday. Use the format MM/DD/YYYY, for example 07/01/2026.',
    ]);
    await send(field, new Event('change'));
    expect([field.value, host.value, hint()]).toEqual(['04/03/2026', '2026-04-03', 'Pick a weekday. Friday, April 3, 2026']);
    await enter(field, 'tomorrow');
    await send(field, new Event('change'));
    expect([field.value, host.value]).toEqual(['10/15/2026', '2026-10-15']);
  });

  it('takes a date of birth without the calendar: figures alone are enough, and the year is in the past', async () => {
    const { host, field } = await picker({ autocomplete: 'bday', max: '2026-10-14' });
    expect([field.inputMode, field.getAttribute('autocomplete')]).toEqual(['numeric', 'bday']);
    await enter(field, '042730');
    await send(field, new Event('change'));
    expect([field.value, host.value]).toEqual(['04/27/1930', '1930-04-27']);
  });

  it('shows a set value as text, and a changed value replaces the text', async () => {
    const { host, field } = await picker({ value: '2026-11-16' });
    expect(field.value).toBe('11/16/2026');
    host.value = '2026-12-01';
    await send(host, new Event('x'));
    expect(field.value).toBe('12/01/2026');
  });

  it('says what is wrong with a wrong date after the field is left, and gives no value', async () => {
    const { host, field } = await picker({ min: '2026-10-10', max: '2026-10-30', isDateDisabled: (iso: string) => iso === '2026-10-20' });
    const cases: Array<[string, string]> = [
      ['13/45/2026', 'Enter a real date in the format MM/DD/YYYY, for example 07/01/2026'],
      ['10/09/2026', 'Enter a date on or after 10/10/2026'],
      ['10/31/2026', 'Enter a date on or before 10/30/2026'],
      ['10/20/2026', 'October 20, 2026 is not available. Enter a different date.'],
    ];
    await enter(field, present(cases[0])[0]);
    expect(errorOf(host)).toBe('');
    for (const [text, message] of cases) {
      await enter(field, text);
      await send(field, new Event('change'));
      expect([errorOf(host), host.value, internalsOf(host).validationMessage]).toEqual([`Error: ${message}`, '', message]);
    }
    await enter(field, '10/12/2026');
    expect([errorOf(host), host.value, internalsOf(host).validationMessage]).toEqual(['', '2026-10-12', '']);
  });

  it('tells the page when the field is left, and is not valid without a date when it is required', async () => {
    const { host, field } = await picker({ required: true });
    expect(internalsOf(host).validationMessage).toBe('Enter a date');
    const changes = heard(host, 'change');
    await enter(field, '10/20/2026');
    await send(field, new Event('change'));
    expect([changes.length, internalsOf(host).validationMessage]).toEqual([1, '']);
  });

  it('submits the form when Enter is pressed in the field, but not the Enter that ends a word of an input method', async () => {
    const form = await mount<HTMLFormElement>('<form><cf-date-picker label="Due"></cf-date-picker></form>');
    const submit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const field = inside<HTMLInputElement>(inside(form, 'cf-date-picker'), 'input');
    await press(field, 'Enter', { isComposing: true });
    expect(submit).not.toHaveBeenCalled();
    await press(field, 'Enter');
    expect(submit).toHaveBeenCalledTimes(1);
  });

  it('opens with Alt+Arrow Down but not with Arrow Down, moves the focus into the calendar, and closes with Escape and focus back on the button', async () => {
    const { host, field, button } = await picker({ value: '2026-10-20' });
    expect([host.open, button.getAttribute('aria-expanded'), button.getAttribute('aria-label')]).toEqual([
      false,
      'false',
      'Change date, October 20, 2026',
    ]);
    await press(field, 'ArrowDown');
    expect(host.open).toBe(false);
    await press(field, 'ArrowDown', { altKey: true });
    await rendered();
    expect([host.open, button.getAttribute('aria-expanded')]).toEqual([true, 'true']);
    expect(inside(host, 'cf-calendar').shadowRoot?.activeElement).toBe(day(host, '2026-10-20'));
    await press(inside(host, 'cf-calendar'), 'Escape');
    expect([host.open, button.getAttribute('aria-expanded'), host.shadowRoot?.activeElement]).toEqual([false, 'false', button]);
  });

  it('closes with a press outside and when the focus leaves, and stays open when the focus moves inside', async () => {
    const { host, field, button } = await picker();
    await click(button);
    await click(button);
    expect(host.open).toBe(false);
    await click(button);
    await leave(button, field);
    expect(host.open).toBe(true);
    await point(inside(host, 'input'), 'pointerdown');
    expect(host.open).toBe(true);
    await point(document.body, 'pointerdown');
    expect(host.open).toBe(false);
    await click(button);
    await leave(button);
    expect(host.open, 'the focus went to nothing, as when a screen reader moves on or the window is left').toBe(true);
    await leave(button, document.body);
    expect(host.open).toBe(false);
  });

  it('chooses a date in the calendar: sets the value and the text, tells the page once, closes, and returns the focus to the button', async () => {
    const { host, field, button } = await picker();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await click(button);
    await click(day(host, '2026-10-14'));
    expect([host.value, internalsOf(host).value, field.value, host.open]).toEqual(['2026-10-14', '2026-10-14', '10/14/2026', false]);
    expect([inputs.length, changes.length, host.shadowRoot?.activeElement]).toEqual([1, 1, button]);
  });

  it('chooses today with the Today button, unless today cannot be chosen', async () => {
    const { host, button } = await picker();
    await click(button);
    await click(inside(host, '.cf-date-picker__footer button'));
    expect([host.value, host.open]).toEqual(['2026-10-14', false]);
    const late = await picker({ min: '2026-10-20' });
    expect(inside<HTMLButtonElement>(late.host, '.cf-date-picker__footer button').disabled).toBe(true);
  });

  it('opens and closes with its methods, and does not open when it is disabled', async () => {
    const { host } = await picker();
    await host.show();
    await host.show();
    expect(host.open).toBe(true);
    await host.close();
    expect(host.open).toBe(false);
    const off = await picker({ disabled: true });
    await click(off.button);
    await off.host.show();
    expect(off.host.open).toBe(false);
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-date-picker', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([await rests({}), await rests({ value: '2026-03-09' })]).toEqual([true, false]);
});

it('closes with the Close button, which puts the focus back on the calendar button and changes nothing', async () => {
  const { host, button } = await picker();
  await click(button);
  await click(present(allInside(host, '.cf-date-picker__footer button').at(-1)));
  expect([host.open, host.value, host.shadowRoot?.activeElement]).toEqual([false, '', button]);
});

checkContract(import.meta.dirname, samples, {
  // The example shows in the hint of an empty field, and the first sample has a date.
  settings: ['example', 'min', 'timeZone', 'today'],
  classes: ['cf-date-picker--above', 'cf-date-picker--end'],
});
