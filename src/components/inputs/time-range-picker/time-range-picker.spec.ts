import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import '../time-picker/time-picker.tsx';
import './time-range-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { enter, heard, inside, leave, press, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './time-range-picker.samples.ts';

interface RangeHost extends HTMLElement {
  start: string;
  end: string;
  formResetCallback(): void;
}

// The control, its two pickers, and their text fields.
async function range(settings: Record<string, SettingValue> = {}) {
  const host = await mountElement<RangeHost>('cf-time-range-picker', { label: 'Hours', name: 'hours', ...settings });
  const picker = (name: string): HTMLElement => inside(host, `[part~="${name}"]`);
  const field = (name: string): HTMLInputElement => inside<HTMLInputElement>(picker(name), 'input');
  const times = (name: string): string[] => textsOf(picker(name), '.cf-combobox__option-label');
  const sent = (): Array<[string, FormDataEntryValue]> => [...(internalsOf(host).value as FormData)];
  return {
    host,
    picker,
    field,
    times,
    sent,
    problem: () => internalsOf(host).validationMessage,
    group: inside(host, '.cf-field-pair__fields'),
    errors: () => textsOf(host, '.cf-inline-validation-message'),
  };
}

describe('time-range-picker', () => {
  it('renders cf-time-range-picker with its defaults', async () => {
    const host = await mount('<cf-time-range-picker></cf-time-range-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('gives the start and the end as they are typed, tells the page, and sends both with the form', async () => {
    const { host, field, sent } = await range();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(field('start'), '9:30 am');
    await enter(field('end'), '5 pm');
    expect([host.start, host.end, inputs.length, changes.length]).toEqual(['09:30', '17:00', 2, 0]);
    expect(sent()).toEqual([
      ['hours-start', '09:30'],
      ['hours-end', '17:00'],
    ]);
    await leave(field('end'));
    expect(changes).toHaveLength(1);
  });

  it('sends the two times under names of their own, and nothing without a name', async () => {
    const named = await range({ startName: 'opens', endName: 'closes', start: '08:00', end: '12:00' });
    expect(named.sent()).toEqual([
      ['opens', '08:00'],
      ['closes', '12:00'],
    ]);
    const unnamed = await range({ name: '', start: '08:00', end: '12:00' });
    expect(internalsOf(unnamed.host).value).toBeNull();
  });

  it('lists end times from the start on, within the limits', async () => {
    const { field, times } = await range({ min: '08:00', max: '12:00', step: 60 });
    expect([times('start')[0], times('start').at(-1), times('end')[0]]).toEqual(['8:00 a.m.', '12:00 p.m.', '8:00 a.m.']);
    await enter(field('start'), '10:00 am');
    expect(times('end')).toEqual(['10:00 a.m.', '11:00 a.m.', '12:00 p.m.']);
    expect(times('start')).toHaveLength(5);
  });

  it('asks for a later end when the start moves past it, keeps both times, and accepts an end equal to the start', async () => {
    const { host, field, group, errors, problem } = await range({ start: '09:00', end: '10:00' });
    await enter(field('start'), '11:30 am');
    expect([errors(), problem()]).toEqual([[], 'Enter an end time of 11:30 a.m. or later']);
    await leave(group);
    expect([host.start, host.end, field('end').value, errors()]).toEqual([
      '11:30',
      '10:00',
      '10:00 a.m.',
      ['Error: Enter an end time of 11:30 a.m. or later'],
    ]);
    await enter(field('start'), '10:00 am');
    expect([errors(), problem()]).toEqual([[], '']);
  });

  it('asks for the missing time, and for both only when it is required', async () => {
    const { field, group, errors, problem } = await range();
    await enter(field('start'), '9 am');
    await leave(group);
    expect([errors(), problem()]).toEqual([['Error: Enter an end time'], 'Enter an end time']);
    await enter(field('start'), '');
    expect([errors(), problem()]).toEqual([[], '']);
    await enter(field('end'), '9 am');
    expect(errors()).toEqual(['Error: Enter a start time']);
    expect((await range({ required: true })).problem()).toBe('Enter a start time and an end time');
  });

  it('leaves text that a field cannot read to that field', async () => {
    const { host, field, group, errors, problem } = await range({ start: '09:00' });
    await enter(field('end'), 'late');
    await leave(field('end'));
    await leave(group);
    expect([host.end, errors(), problem().startsWith('Enter a time in the format')]).toEqual(['', [], true]);
  });

  it('gives its labels and its time zone to the two pickers', async () => {
    const { picker } = await range({ startLabel: 'From', endLabel: 'Until', zone: 'CET', zoneName: 'Central European Time' });
    for (const [name, label] of [
      ['start', 'From'],
      ['end', 'Until'],
    ] as const) {
      expect([textsOf(picker(name), 'label'), textsOf(picker(name), '.cf-time-picker__zone')]).toEqual([[label], ['CET']]);
      expect(textsOf(picker(name), '.cf-form-field__hint')[0]).toContain('Central European Time (CET)');
    }
  });

  it('follows times the page sets, and goes back to the times of the page on a reset', async () => {
    const host = await mount<RangeHost>('<cf-time-range-picker start="09:00" end="10:00"></cf-time-range-picker>');
    const texts = (): string[] => ['start', 'end'].map((name) => inside<HTMLInputElement>(inside(host, `[part~="${name}"]`), 'input').value);
    host.end = '15:00';
    await rendered();
    await rendered();
    expect(texts()).toEqual(['9:00 a.m.', '3:00 p.m.']);
    await enter(inside<HTMLInputElement>(inside(host, '[part~="start"]'), 'input'), 'soon');
    host.formResetCallback();
    await rendered();
    await rendered();
    expect([host.start, host.end, ...texts()]).toEqual(['09:00', '10:00', '9:00 a.m.', '10:00 a.m.']);
  });

  it('takes back its times when the browser restores the form, and keeps them when the state holds no times', async () => {
    const saved = await range({ start: '09:30', end: '17:00' });
    const { host, field, sent } = await range({ start: '08:00', end: '12:00' });
    await restoreForm(host, saved.host);
    expect([host.start, host.end, field('start').value, field('end').value, sent()]).toEqual([
      '09:30',
      '17:00',
      '9:30 a.m.',
      '5:00 p.m.',
      [
        ['hours-start', '09:30'],
        ['hours-end', '17:00'],
      ],
    ]);
    await restoreForm(host, '08:00');
    expect([host.start, host.end]).toEqual(['09:30', '17:00']);
  });

  it('chooses a time from a list with the keyboard', async () => {
    const { host, field } = await range({ start: '09:00' });
    await press(field('end'), ['ArrowDown', 'ArrowDown', 'Enter']);
    expect([host.start, host.end]).toEqual(['09:00', '09:30']);
  });
});

checkContract(import.meta.dirname, samples, {
  // The first line is what the two pickers show in their own shadow roots.
  settings: ['start', 'end', 'startLabel', 'endLabel', 'min', 'max', 'step', 'zone', 'zoneName', 'name', 'startName', 'endName', 'optional'],
});
