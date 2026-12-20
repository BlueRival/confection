import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './radio-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './radio-group.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, heard, send } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('radio-group', () => {
  it('renders cf-radio-group with its defaults', async () => {
    const host = await mount('<cf-radio-group></cf-radio-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const OPTIONS = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta', disabled: true },
  { value: 'c', label: 'Gamma' },
];
const call = (host: HTMLElement, name: string, ...values: SettingValue[]): SettingValue =>
  Reflect.apply(Reflect.get(host, name) as (...all: SettingValue[]) => SettingValue, host, values);
const radios = (host: HTMLElement): HTMLInputElement[] => allInside(host, 'input') as HTMLInputElement[];

describe('how a radio group works in a form', () => {
  it('sets its value and fires change once when a person chooses, and sends the value to the form', async () => {
    const host = await mountElement('cf-radio-group', { name: 'pick', options: OPTIONS });
    const changes = heard(host, 'change');
    expect([Reflect.get(host, 'value'), internalsOf(host).value]).toEqual(['', null]);
    const [first, , third] = radios(host);
    present(third).checked = true;
    await send(present(third), new Event('input', { bubbles: true, composed: true }));
    await send(present(third), new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'value'), internalsOf(host).value, changes.length, present(first).checked]).toEqual(['c', 'c', 1, false]);
  });

  it('turns off a disabled option, or every option when the group is disabled', async () => {
    const host = await mountElement('cf-radio-group', { options: OPTIONS });
    expect(radios(host).map((radio) => radio.disabled)).toEqual([false, true, false]);
    Reflect.set(host, 'disabled', true);
    await rendered();
    expect(radios(host).map((radio) => radio.disabled)).toEqual([true, true, true]);
  });

  it('goes back to no choice on reset, and is invalid while it is required and nothing is chosen', async () => {
    const host = await mountElement('cf-radio-group', { options: OPTIONS, value: 'a', required: true });
    Reflect.set(host, 'value', 'c');
    await rendered();
    expect(radios(host).map((radio) => radio.checked)).toEqual([false, false, true]);
    call(host, 'formResetCallback');
    await rendered();
    expect([Reflect.get(host, 'value'), radios(host).map((radio) => radio.checked)]).toEqual(['', [false, false, false]]);
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['name', 'optional', 'value'],
});
