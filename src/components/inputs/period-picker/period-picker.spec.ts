import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './period-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { restoreForm } from '../../../../spec-support/restore-form.ts';
import { click, enter, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './period-picker.samples.ts';

interface PeriodHost extends HTMLElement {
  preset: string;
  start: string;
  end: string;
}

// A period picker with a fixed today (a Wednesday in October 2026).
const period = (settings: Record<string, SettingValue> = {}): Promise<PeriodHost> =>
  mountElement<PeriodHost>('cf-period-picker', { today: '2026-10-14', ...settings });

// Chooses the preset in the list, as a person does.
async function choosePreset(host: HTMLElement, preset: string): Promise<void> {
  const list = inside<HTMLSelectElement>(host, 'select');
  list.value = preset;
  await send(list, new Event('change', { bubbles: true }));
}

const statement = (host: HTMLElement): string => textsOf(host, '.cf-period-picker__statement')[0] ?? '';
const announced = (host: HTMLElement): string => textsOf(host, '[role="status"]')[0] ?? '';
const rangeOf = (host: HTMLElement): HTMLElement => inside(host, 'cf-date-range-picker');

// Types the custom range and chooses "Apply period".
async function applyRange(host: HTMLElement, start: string, end: string): Promise<void> {
  await enter(inside(rangeOf(host), '#start'), start);
  await enter(inside(rangeOf(host), '#end'), end);
  await click(inside(host, '.cf-button--primary'));
  await rendered();
}

describe('period-picker', () => {
  it('renders cf-period-picker with its defaults', async () => {
    const host = await mount('<cf-period-picker></cf-period-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('applies a preset at once: the dates, the words under the controls, what a screen reader is told, and one event', async () => {
    const host = await period({ name: 'span' });
    const changes = heard(host, 'cf-period-change');
    expect([host.preset, host.start, host.end, statement(host), changes.length]).toEqual([
      'last-30-days',
      '2026-09-15',
      '2026-10-14',
      'September 15, 2026 to October 14, 2026 (last 30 days)',
      0,
    ]);
    await choosePreset(host, 'last-7-days');
    expect([host.start, host.end, statement(host), announced(host)]).toEqual([
      '2026-10-08',
      '2026-10-14',
      'October 8, 2026 to October 14, 2026 (last 7 days)',
      'Showing October 8, 2026 to October 14, 2026 (last 7 days).',
    ]);
    expect(changes).toEqual([
      { start: '2026-10-08', end: '2026-10-14', label: 'October 8, 2026 to October 14, 2026 (last 7 days)', preset: 'last-7-days' },
    ]);
    expect([...(internalsOf(host).value as FormData).entries()]).toEqual([
      ['span-start', '2026-10-08'],
      ['span-end', '2026-10-14'],
    ]);
  });

  it('reads a whole calendar month as the month, and a month to date as a range', async () => {
    const host = await period();
    await choosePreset(host, 'last-month');
    expect([host.start, host.end, statement(host)]).toEqual(['2026-09-01', '2026-09-30', 'September 2026 (last month)']);
    await choosePreset(host, 'this-month');
    expect([host.start, host.end, statement(host)]).toEqual(['2026-10-01', '2026-10-14', 'October 1, 2026 to October 14, 2026 (this month)']);
  });

  it('goes back to the preset of the page, with its dates, when the form is reset', async () => {
    const host = await mount<PeriodHost>('<cf-period-picker today="2026-10-14" preset="last-month"></cf-period-picker>');
    await choosePreset(host, 'last-7-days');
    Reflect.apply(Reflect.get(host, 'formResetCallback') as () => void, host, []);
    await rendered();
    expect([host.preset, host.start, host.end, inside<HTMLSelectElement>(host, 'select').value]).toEqual([
      'last-month',
      '2026-09-01',
      '2026-09-30',
      'last-month',
    ]);
  });

  it('takes back its preset and its dates when the browser restores the form, and keeps them when the state is not its own', async () => {
    const saved = await period({ name: 'span' });
    await choosePreset(saved, 'custom');
    await applyRange(saved, '10/01/2026', '10/05/2026');
    const host = await period({ name: 'span', preset: 'last-month' });
    await restoreForm(host, saved);
    const sent = [...(internalsOf(host).value as FormData).entries()];
    expect([host.preset, host.start, host.end, sent, statement(host)]).toEqual([
      'custom',
      '2026-10-01',
      '2026-10-05',
      [
        ['span-start', '2026-10-01'],
        ['span-end', '2026-10-05'],
      ],
      statement(saved),
    ]);
    const month = await period({ preset: 'this-month' });
    await restoreForm(host, month);
    expect([host.preset, inside<HTMLSelectElement>(host, 'select').value]).toEqual(['this-month', 'this-month']);
    await restoreForm(host, 'last-7-days');
    expect(host.preset).toBe('this-month');
  });

  it('shows the custom range only for the custom preset, and applies nothing until "Apply period" is chosen', async () => {
    const host = await period();
    const changes = heard(host, 'cf-period-change');
    expect(host.shadowRoot?.querySelector('cf-date-range-picker')).toBeNull();
    await choosePreset(host, 'custom');
    expect([changes.length, rangeOf(host).getAttribute('start')]).toEqual([0, '2026-09-15']);
    await applyRange(host, '10/01/2026', '10/05/2026');
    expect(changes).toEqual([{ start: '2026-10-01', end: '2026-10-05', label: 'October 1, 2026 to October 5, 2026', preset: 'custom' }]);
    expect([host.preset, host.start, host.end, statement(host)]).toEqual([
      'custom',
      '2026-10-01',
      '2026-10-05',
      'October 1, 2026 to October 5, 2026',
    ]);
    await choosePreset(host, 'last-7-days');
    expect(host.shadowRoot?.querySelector('cf-date-range-picker')).toBeNull();
  });

  it('tells the page what is wrong with a custom range, applies nothing, and keeps the old period', async () => {
    const host = await period({ preset: 'custom', start: '2026-09-01', end: '2026-09-30' });
    const [changes, invalid] = [heard(host, 'cf-period-change'), heard(host, 'cf-period-invalid')];
    await applyRange(host, '10/09/2026', '10/05/2026');
    expect(invalid).toEqual([{ errors: [{ field: 'end', message: 'The end date must be on or after the start date' }] }]);
    await applyRange(host, '10/09/2026', '10/20/2026');
    expect(invalid[1]).toEqual({ errors: [{ field: 'end', message: 'The end date cannot be after today, October 14, 2026' }] });
    await applyRange(host, '', '');
    expect(invalid[2]).toEqual({
      errors: [
        { field: 'start', message: 'Enter a start date in the format MM/DD/YYYY, for example 07/01/2026' },
        { field: 'end', message: 'Enter an end date in the format MM/DD/YYYY, for example 07/01/2026' },
      ],
    });
    expect([changes.length, host.start, host.end]).toEqual([0, '2026-09-01', '2026-09-30']);
  });

  it('does not accept a custom range of more than 366 days', async () => {
    const host = await period({ preset: 'custom', start: '2026-09-01', end: '2026-09-30' });
    const invalid = heard(host, 'cf-period-invalid');
    await applyRange(host, '10/01/2025', '10/14/2026');
    expect(invalid).toEqual([{ errors: [{ field: 'end', message: 'The range cannot be longer than 366 days. Choose a shorter range.' }] }]);
  });

  it('starts from the default for a name that is no preset, leaves out the statement when asked, and does not change when it is disabled', async () => {
    const host = await period({ preset: 'nonsense', hideStatement: true, disabled: true });
    expect([host.preset, host.start, host.end, host.shadowRoot?.querySelector('.cf-period-picker__statement')]).toEqual([
      'last-30-days',
      '2026-09-15',
      '2026-10-14',
      null,
    ]);
    expect(inside<HTMLSelectElement>(host, 'select').disabled).toBe(true);
  });

  it('works out the dates again when today changes', async () => {
    const host = await period({ preset: 'last-7-days' });
    Reflect.set(host, 'today', '2026-11-20');
    await rendered();
    expect([host.start, host.end, statement(host)]).toEqual(['2026-11-14', '2026-11-20', 'November 14, 2026 to November 20, 2026 (last 7 days)']);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required', 'timeZone', 'value'],
});
