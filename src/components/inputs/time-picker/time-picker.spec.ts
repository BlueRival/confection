import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './time-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { click, enter, heard, inside, leave, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './time-picker.samples.ts';

interface TimeHost extends HTMLElement {
  getProblem(): Promise<string>;
  formResetCallback(): void;
  value: string;
  open: boolean;
}

// The time picker, its input, and the time that a screen reader is told is active.
async function picker(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: TimeHost; input: HTMLInputElement; active: () => string | undefined }> {
  const host = await mountElement<TimeHost>('cf-time-picker', { label: 'Start', ...settings });
  const input = inside<HTMLInputElement>(host, 'input');
  const active = (): string | undefined => {
    const id = input.getAttribute('aria-activedescendant');
    return id === null ? undefined : inside(host, `#${id} .cf-combobox__option-label`).textContent;
  };
  return { host, input, active };
}

describe('time-picker', () => {
  it('renders cf-time-picker with its defaults', async () => {
    const host = await mount('<cf-time-picker></cf-time-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('tells another element what is wrong before it shows it, and a form reset clears text that is not a time', async () => {
    const { host, input } = await picker();
    const problem = async (): Promise<string> => host.getProblem();
    await enter(input, 'noonish');
    expect(await problem()).not.toBe('');
    expect(textsOf(host, '.cf-inline-validation-message')).toEqual([]);
    await leave(input);
    expect(textsOf(host, '.cf-inline-validation-message')).toHaveLength(1);
    host.formResetCallback();
    await rendered();
    expect([input.value, await problem(), textsOf(host, '.cf-inline-validation-message')]).toEqual(['', '', []]);
  });

  it('lists the times from min to max at each step, and uses 30 minutes for a step that is not 15, 30, or 60', async () => {
    const { host } = await picker({ step: 15, min: '08:00', max: '09:00', open: true });
    expect(textsOf(host, '[role="option"]')).toEqual(['8:00 a.m.', '8:15 a.m.', '8:30 a.m.', '8:45 a.m.', '9:00 a.m.']);
    const odd = await picker({ step: 20, min: '11:30', max: '13:00', open: true });
    expect(textsOf(odd.host, '[role="option"]')).toEqual(['11:30 a.m.', '12:00 p.m.', '12:30 p.m.', '1:00 p.m.']);
    const whole = await picker({ step: 60, min: '', max: '', open: true });
    const times = textsOf(whole.host, '[role="option"]');
    expect([times.length, times[0], times.at(-1)]).toEqual([24, '12:00 a.m.', '11:00 p.m.']);
  });

  it('goes back to the time of the page when the form is reset', async () => {
    const host = await mount<TimeHost>('<cf-time-picker label="Start" value="09:00"></cf-time-picker>');
    const input = inside<HTMLInputElement>(host, 'input');
    await enter(input, '2:30 pm');
    await press(input, 'Enter');
    expect(host.value).toBe('14:30');
    Reflect.apply(Reflect.get(host, 'formResetCallback') as () => void, host, []);
    await rendered();
    expect([host.value, input.value, internalsOf(host).value]).toEqual(['09:00', '9:00 a.m.', '09:00']);
  });

  it('opens on the time nearest the value with the arrow keys, and keeps the list whole while the user types', async () => {
    const { host, input, active } = await picker({ value: '09:10' });
    await press(input, 'ArrowDown');
    expect([host.open, active(), host.shadowRoot?.querySelectorAll('[role="option"]').length]).toEqual([true, '9:00 a.m.', 48]);
    await press(input, ['ArrowDown', 'ArrowDown', 'ArrowUp']);
    expect(active()).toBe('9:30 a.m.');
    await enter(input, '2');
    expect(host.shadowRoot?.querySelectorAll('[role="option"]').length).toBe(48);
    const empty = await picker();
    await press(empty.input, 'ArrowDown');
    expect(empty.active()).toBe('12:00 a.m.');
    await press(empty.input, ['Escape', 'ArrowUp']);
    expect(empty.active()).toBe('11:30 p.m.');
  });

  it('chooses the active time with Enter, tells the page once, and submits 24 hour time', async () => {
    const { host, input } = await picker({ name: 'start' });
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await press(input, ['ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter']);
    expect([host.value, input.value, host.open, internalsOf(host).value]).toEqual(['01:00', '1:00 a.m.', false, '01:00']);
    expect([inputs.length, changes.length]).toEqual([1, 1]);
    await click(inside(host, '.cf-combobox__toggle'));
    await press(input, 'Enter');
    expect(changes).toHaveLength(1);
  });

  it('closes on Alt and ArrowUp without a change when the user has typed nothing', async () => {
    const { host, input } = await picker({ value: '09:00' });
    const changes = heard(host, 'change');
    await press(input, 'ArrowDown');
    expect(host.open).toBe(true);
    await press(input, 'ArrowUp', { altKey: true });
    expect([host.open, host.value, input.value, changes.length]).toEqual([false, '09:00', '9:00 a.m.', 0]);
  });

  it.each([
    { typed: '9:30 a.m.', value: '09:30', shown: '9:30 a.m.' },
    { typed: '930p', value: '21:30', shown: '9:30 p.m.' },
    { typed: '9 PM', value: '21:00', shown: '9:00 p.m.' },
    { typed: '21:15', value: '21:15', shown: '9:15 p.m.' },
    { typed: 'noon', value: '12:00', shown: '12:00 p.m.' },
    { typed: 'midnight', value: '00:00', shown: '12:00 a.m.' },
  ])('accepts the typed text "$typed" as $value and writes it as "$shown" when focus leaves', async ({ typed, value, shown }) => {
    const { host, input } = await picker();
    const changes = heard(host, 'change');
    await enter(input, typed);
    expect([host.value, changes.length]).toEqual([value, 0]);
    await leave(input);
    expect([input.value, host.value, changes.length, internalsOf(host).validationMessage]).toEqual([shown, value, 1, '']);
  });

  it.each([
    { typed: '9:30', message: 'Add a.m. or p.m. to the time, for example 9:30 a.m.' },
    { typed: '25:00', message: 'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.' },
    { typed: '13 pm', message: 'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.' },
    { typed: '8:75 am', message: 'Enter a time in the format h:mm a.m. or p.m., for example 9:30 a.m.' },
    { typed: '7:00 a.m.', message: 'Enter a time between 8:00 a.m. and 5:00 p.m.' },
  ])('does not accept "$typed", keeps the text, and says "$message"', async ({ typed, message }) => {
    const { host, input } = await picker({ min: '08:00', max: '17:00', value: '09:00' });
    const changes = heard(host, 'change');
    await enter(input, typed);
    await leave(input);
    expect([host.value, input.value, changes.length, internalsOf(host).validationMessage]).toEqual(['', typed, 1, message]);
    expect(textsOf(host, '.cf-inline-validation-message')).toEqual([`Error: ${message}`]);
  });

  it('says the time zone in the hint and the field, and is not valid without a time when it is required', async () => {
    const { host } = await picker({ zone: 'CET', zoneName: 'Central European Time', hint: 'Backups run daily.', required: true });
    expect(textsOf(host, '.cf-form-field__hint')).toEqual([
      'Backups run daily. Enter a time such as 9:30 a.m. All times are Central European Time (CET).',
    ]);
    expect(textsOf(host, '.cf-time-picker__zone')).toEqual(['CET']);
    expect(internalsOf(host).validationMessage).toBe('Enter a time');
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-time-picker', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([await rests({}), await rests({ value: '09:30' })]).toEqual([true, false]);
});

checkContract(import.meta.dirname, samples, {
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'optional', 'step', 'valueLabel'],
});
