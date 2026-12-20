import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import '../calendar/calendar.tsx';
import '../date-picker/date-picker.tsx';
import '../time-picker/time-picker.tsx';
import './date-time-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { click, enter, heard, inside, leave, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './date-time-picker.samples.ts';

interface MomentHost extends HTMLElement {
  value: string;
  min: string;
  formResetCallback(): void;
}

// The control with a fixed today, its two pickers, and their text fields.
async function moment(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<MomentHost>('cf-date-time-picker', { label: 'Start', today: '2026-10-14', ...settings });
  const picker = (name: string): HTMLElement => inside(host, `cf-${name}-picker`);
  const field = (name: string): HTMLInputElement => inside<HTMLInputElement>(picker(name), 'input');
  const problem = (): string => internalsOf(host).validationMessage;
  return {
    host,
    picker,
    field,
    problem,
    group: inside(host, '.cf-field-pair__fields'),
    errors: () => textsOf(host, '.cf-inline-validation-message'),
  };
}

describe('date-time-picker', () => {
  it('renders cf-date-time-picker with its defaults', async () => {
    const host = await mount('<cf-date-time-picker></cf-date-time-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('gives one value as soon as both the date and the time are typed, and tells the page', async () => {
    const { host, field } = await moment();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(field('date'), '10/30/2026');
    expect([host.value, internalsOf(host).value]).toEqual(['', '']);
    await enter(field('time'), '9:30 am');
    expect([host.value, internalsOf(host).value, inputs.length, changes.length]).toEqual(['2026-10-30T09:30', '2026-10-30T09:30', 2, 0]);
    await leave(field('time'));
    expect(changes).toHaveLength(1);
    await enter(field('date'), '10/3');
    expect([host.value, internalsOf(host).value, field('time').value]).toEqual(['', '', '9:30 a.m.']);
  });

  it('takes a date from the calendar and a time from the list', async () => {
    const { host, picker, field } = await moment();
    const changes = heard(host, 'change');
    await click(inside(picker('date'), '.cf-date-picker__button'));
    await click(inside(inside(picker('date'), 'cf-calendar'), '[data-date="2026-10-20"]'));
    await press(field('time'), ['ArrowDown', 'ArrowDown', 'Enter']);
    expect([host.value, changes.length]).toEqual(['2026-10-20T00:30', 2]);
  });

  it('takes back the value that the browser kept when the person returns to the page', async () => {
    const { host, field } = await moment({ value: '2026-10-30T14:05' });
    const restore = async (state: string | null): Promise<string[]> => {
      Reflect.apply(Reflect.get(host, 'formStateRestoreCallback'), host, [state]);
      await rendered();
      await rendered();
      return [field('date').value, field('time').value];
    };
    expect(await restore('2026-11-02T09:30')).toEqual(['11/02/2026', '9:30 a.m.']);
    expect(await restore(null)).toEqual(['', '']);
  });

  it('fills both fields from a value the page sets, also with seconds, and empties them for text that is no date and time', async () => {
    const { host, field } = await moment({ value: '2026-10-30T14:05:00' });
    expect([field('date').value, field('time').value]).toEqual(['10/30/2026', '2:05 p.m.']);
    for (const value of ['2026-13-40T09:00', '2026-10-30T25:00', 'soon']) {
      host.value = value;
      await rendered();
      await rendered();
      expect([field('date').value, field('time').value], value).toEqual(['', '']);
    }
  });

  it('asks for the missing half, and shows it only after the user leaves the pair', async () => {
    const { field, group, errors, problem } = await moment();
    await enter(field('date'), '10/30/2026');
    await leave(field('date'), field('time'));
    await leave(group, inside((await moment()).host, 'fieldset'));
    expect([errors(), problem()]).toEqual([['Error: Enter a time to go with the date'], 'Enter a time to go with the date']);
    await enter(field('date'), '');
    expect([errors(), problem()]).toEqual([[], '']);
    await enter(field('time'), 'noon');
    expect(errors()).toEqual(['Error: Enter a date to go with the time']);
  });

  it('keeps quiet while the focus moves between its own fields', async () => {
    const { field, picker, group, errors, problem } = await moment({ required: true });
    expect(problem()).toBe('Enter a date and a time');
    await enter(field('date'), '10/30/2026');
    await leave(group, picker('time'));
    expect([errors(), problem()]).toEqual([[], 'Enter a time to go with the date']);
  });

  it('is not valid while a field holds text it cannot read, and leaves the message to that field', async () => {
    const { host, picker, field, group, errors, problem } = await moment();
    await enter(field('date'), '10/30/2026');
    await enter(field('time'), '9:30');
    await leave(field('time'));
    await leave(group);
    expect([host.value, problem(), errors()]).toEqual(['', 'Add a.m. or p.m. to the time, for example 9:30 a.m.', []]);
    expect(textsOf(picker('time'), '.cf-inline-validation-message')).toEqual(['Error: Add a.m. or p.m. to the time, for example 9:30 a.m.']);
  });

  it('limits the time on the first and the last day only', async () => {
    const { host, field, picker, group, errors } = await moment({ min: '2026-10-15T09:00', max: '2026-10-20T17:00', step: 60 });
    const times = (): string[] => textsOf(picker('time'), '.cf-combobox__option-label');
    await enter(field('date'), '10/15/2026');
    expect([times()[0], times().at(-1)]).toEqual(['9:00 a.m.', '11:00 p.m.']);
    await enter(field('date'), '10/20/2026');
    expect([times()[0], times().at(-1)]).toEqual(['12:00 a.m.', '5:00 p.m.']);
    await enter(field('date'), '10/16/2026');
    await enter(field('time'), '8:00 am');
    expect([times().length, host.value]).toEqual([24, '2026-10-16T08:00']);
    await enter(field('date'), '10/15/2026');
    await leave(group);
    expect([host.value, errors()]).toEqual(['', ['Error: Enter a date and time on or after October 15, 2026, 9:00 a.m.']]);
    await enter(field('time'), '6:00 pm');
    await enter(field('date'), '10/20/2026');
    expect([host.value, errors()]).toEqual(['', ['Error: Enter a date and time on or before October 20, 2026, 5:00 p.m.']]);
  });

  it('gives its labels, its time zone, and its day to the two pickers', async () => {
    const { picker } = await moment({
      dateLabel: 'Visit date',
      timeLabel: 'Visit time',
      zone: 'CET',
      zoneName: 'Central European Time',
      timeZone: 'Europe/Paris',
      isDateDisabled: () => true,
    });
    expect([...textsOf(picker('date'), 'label'), ...textsOf(picker('time'), 'label'), ...textsOf(picker('time'), '.cf-time-picker__zone')]).toEqual([
      'Visit date',
      'Visit time',
      'CET',
    ]);
    expect(textsOf(picker('time'), '.cf-form-field__hint')[0]).toContain('Central European Time (CET)');
    expect(picker('date')).toMatchObject({ today: '2026-10-14', timeZone: 'Europe/Paris' });
    expect(inside<HTMLButtonElement>(picker('date'), '.cf-date-picker__footer button').disabled).toBe(true);
  });

  it('submits its form on Enter in a field, but not on Enter that chooses a time or presses a button', async () => {
    const page = await mount('<form><cf-date-time-picker name="start" value="2026-10-30T09:30"></cf-date-time-picker></form>');
    const host = page.localName === 'form' ? inside(page, 'cf-date-time-picker') : page;
    const form = host.closest('form') ?? document.createElement('form');
    let sent = 0;
    form.requestSubmit = () => {
      sent += 1;
    };
    const [date, time] = [inside(host, 'cf-date-picker'), inside(host, 'cf-time-picker')];
    await press(inside(time, 'input'), ['ArrowDown', 'ArrowDown', 'Enter']);
    await press(inside(date, '.cf-date-picker__button'), 'Enter');
    expect([sent, (host as MomentHost).value]).toEqual([0, '2026-10-30T10:00']);
    await press(inside(date, 'input'), 'Enter');
    expect(sent).toBe(1);
  });

  it('goes back to the value of the page on a reset, and drops text that could not be read', async () => {
    const empty = await moment();
    await enter(empty.field('date'), 'soon');
    await leave(empty.group);
    empty.host.formResetCallback();
    await rendered();
    await rendered();
    expect([empty.field('date').value, empty.errors(), empty.problem()]).toEqual(['', [], '']);
    const host = await mount<MomentHost>('<cf-date-time-picker value="2026-10-30T09:30"></cf-date-time-picker>');
    await enter(inside<HTMLInputElement>(inside(host, 'cf-time-picker'), 'input'), '4 pm');
    expect(host.value).toBe('2026-10-30T16:00');
    host.formResetCallback();
    await rendered();
    await rendered();
    expect([host.value, inside<HTMLInputElement>(inside(host, 'cf-time-picker'), 'input').value]).toEqual(['2026-10-30T09:30', '9:30 a.m.']);
  });
});

checkContract(import.meta.dirname, samples, {
  // The first line is what the two pickers show in their own shadow roots.
  settings: ['dateLabel', 'max', 'min', 'step', 'timeLabel', 'timeZone', 'today', 'value', 'zone', 'zoneName', 'name', 'optional'],
});
