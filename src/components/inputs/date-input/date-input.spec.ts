import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './date-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { enter, heard, inside, leave, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './date-input.samples.ts';

interface DateInputHost extends HTMLElement {
  value: string;
}

// A date input, and its month, day and year fields.
async function dateInput(
  settings: Record<string, SettingValue> = {},
): Promise<{ host: DateInputHost; month: HTMLInputElement; day: HTMLInputElement; year: HTMLInputElement }> {
  const host = await mountElement<DateInputHost>('cf-date-input', { label: 'Birth date', ...settings });
  return {
    host,
    month: inside<HTMLInputElement>(host, '#month'),
    day: inside<HTMLInputElement>(host, '#day'),
    year: inside<HTMLInputElement>(host, '#year'),
  };
}

// Types a whole date into the three fields, then leaves them.
async function typeDate(
  fields: { month: HTMLInputElement; day: HTMLInputElement; year: HTMLInputElement },
  month: string,
  day: string,
  year: string,
): Promise<void> {
  await enter(fields.month, month);
  await enter(fields.day, day);
  await enter(fields.year, year);
  await leave(fields.year);
}

const errorOf = (host: HTMLElement): string => textsOf(host, '.cf-inline-validation-message')[0] ?? '';

describe('date-input', () => {
  it('renders cf-date-input with its defaults', async () => {
    const host = await mount('<cf-date-input></cf-date-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('makes the value from the three fields once the date is real, tells the page, and has no value before that', async () => {
    const fields = await dateInput({ name: 'birth' });
    const { host } = fields;
    const inputs = heard(host, 'input');
    await enter(fields.month, '4');
    await enter(fields.day, '27');
    await enter(fields.year, '198');
    expect([host.value, internalsOf(host).value]).toEqual(['', '']);
    await enter(fields.year, '1984');
    expect([host.value, internalsOf(host).value, inputs.length]).toEqual(['1984-04-27', '1984-04-27', 4]);
    await send(fields.year, new Event('change'));
    await enter(fields.day, '31');
    expect(host.value).toBe('');
  });

  it('keeps only digits in a field', async () => {
    const { month, day } = await dateInput();
    await enter(month, '1a2');
    await enter(day, '-3');
    expect([month.value, day.value]).toEqual(['12', '3']);
  });

  it('fills the fields from a set value, and from a changed value', async () => {
    const { host, month, day, year } = await dateInput({ value: '2026-11-05' });
    expect([month.value, day.value, year.value]).toEqual(['11', '5', '2026']);
    host.value = '1999-02-03';
    await send(host, new Event('x'));
    expect([month.value, day.value, year.value]).toEqual(['2', '3', '1999']);
    host.value = '';
    await send(host, new Event('x'));
    expect([month.value, day.value, year.value]).toEqual(['', '', '']);
  });

  it('says what is missing or wrong only after the focus leaves all three fields, and states the fix', async () => {
    const fields = await dateInput();
    const { host, month, day, year } = fields;
    await enter(month, '4');
    await leave(month, day);
    expect(errorOf(host)).toBe('');
    await leave(day);
    expect(errorOf(host)).toBe('Error: The date must include a day and a year');
    await enter(day, '27');
    await enter(year, '84');
    expect(errorOf(host)).toBe('Error: Enter a year with 4 digits, for example 1984');
    await enter(month, '2');
    await enter(day, '30');
    await enter(year, '1984');
    expect([errorOf(host), host.value, internalsOf(host).validationMessage]).toEqual([
      'Error: Enter a real date, for example 4 27 1984',
      '',
      'Enter a real date, for example 4 27 1984',
    ]);
    await enter(day, '28');
    expect([errorOf(host), host.value, internalsOf(host).validationMessage]).toEqual(['', '1984-02-28', '']);
  });

  it('rejects a date before the minimum or after the maximum, and accepts the limits themselves', async () => {
    const fields = await dateInput({ min: '2026-10-01', max: '2027-03-31' });
    const { host } = fields;
    await typeDate(fields, '9', '30', '2026');
    expect(errorOf(host)).toBe('Error: Enter a date on or after 10/01/2026');
    await typeDate(fields, '4', '1', '2027');
    expect(errorOf(host)).toBe('Error: Enter a date on or before 03/31/2027');
    await typeDate(fields, '10', '1', '2026');
    await typeDate(fields, '3', '31', '2027');
    expect([errorOf(host), host.value]).toEqual(['', '2027-03-31']);
  });

  it('is not valid without a date when it is required, and shows a consumer error', async () => {
    const { host } = await dateInput({ required: true });
    expect(internalsOf(host).validationMessage).toBe('Enter a date');
    const failed = await dateInput({ error: 'Enter a real date, such as 03 01 2027' });
    expect([errorOf(failed.host), internalsOf(failed.host).validationMessage]).toEqual([
      'Error: Enter a real date, such as 03 01 2027',
      'Enter a real date, such as 03 01 2027',
    ]);
  });

  it('tells the page when a field is finished, and does not take typing when it is disabled', async () => {
    const { host, month } = await dateInput();
    const changes = heard(host, 'change');
    await send(month, new Event('change'));
    expect(changes).toHaveLength(1);
    const off = await dateInput({ disabled: true });
    expect([off.month.disabled, off.day.disabled, off.year.disabled]).toEqual([true, true, true]);
  });

  it('submits its form on Enter with the date typed so far, but not while the person composes a character', async () => {
    const form = document.createElement('form');
    const submit = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const fields = await dateInput({ name: 'birth' });
    document.body.append(form);
    form.append(fields.host);
    await rendered();
    await enter(fields.month, '4');
    await enter(fields.day, '27');
    await enter(fields.year, '1984');
    await press(fields.year, 'Enter', { isComposing: true });
    await press(fields.year, '5');
    expect(submit).not.toHaveBeenCalled();
    const entered = await press(fields.year, 'Enter');
    expect([submit.mock.calls.length, entered.defaultPrevented, internalsOf(fields.host).value]).toEqual([1, true, '1984-04-27']);
  });

  it('names the three fields for browser autofill when it is a birth date', async () => {
    const { month, day, year } = await dateInput({ autocomplete: 'bday' });
    expect([month, day, year].map((field) => field.getAttribute('autocomplete'))).toEqual(['bday-month', 'bday-day', 'bday-year']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['max', 'min', 'name', 'required', 'value'],
});
