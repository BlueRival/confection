import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './switch.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './switch.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { heard, inside, send, textsOf } from '../../../../spec-support/user.ts';

describe('switch', () => {
  it('renders cf-switch with its defaults', async () => {
    const host = await mount('<cf-switch></cf-switch>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const call = (host: HTMLElement, name: string, ...values: SettingValue[]): SettingValue =>
  Reflect.apply(Reflect.get(host, name) as (...all: SettingValue[]) => SettingValue, host, values);

describe('how a switch works in a form', () => {
  it('checked by a person, fires input and change once, clears the mixed state, and sends its value only while checked', async () => {
    const host = await mountElement('cf-switch', { name: 'agree', value: 'yes' });
    const field = inside<HTMLInputElement>(host, 'input');
    const inputs = heard(host, 'input');
    const changes = heard(host, 'change');
    expect(internalsOf(host).value).toBeNull();
    field.checked = true;
    await send(field, new Event('input', { bubbles: true, composed: true }));
    await send(field, new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'checked'), internalsOf(host).value, inputs.length, changes.length]).toEqual([true, 'yes', 1, 1]);
    field.checked = false;
    await send(field, new Event('input', { bubbles: true, composed: true }));
    await send(field, new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'checked'), internalsOf(host).value, changes.length]).toEqual([false, null, 2]);
  });

  it('goes back to its first state on reset, and takes a restored state', async () => {
    const host = await mount('<cf-switch checked value="yes"></cf-switch>');
    const field = inside<HTMLInputElement>(host, 'input');
    field.checked = false;
    await send(field, new Event('input', { bubbles: true }));
    Reflect.set(host, 'value', 'other');
    call(host, 'formResetCallback');
    await rendered();
    expect([Reflect.get(host, 'checked'), Reflect.get(host, 'value'), field.checked]).toEqual([true, 'yes', true]);
    call(host, 'formStateRestoreCallback', null);
    expect(Reflect.get(host, 'checked')).toBe(false);
    call(host, 'formStateRestoreCallback', 'yes');
    expect(Reflect.get(host, 'checked')).toBe(true);
  });

  it('has the switch role, and says On or Off only when asked', async () => {
    const host = await mountElement('cf-switch', { showState: true });
    expect([inside(host, 'input').getAttribute('role'), textsOf(host, '[part="state"]')]).toEqual(['switch', ['Off']]);
    Reflect.set(host, 'checked', true);
    await rendered();
    expect(textsOf(host, '[part="state"]')).toEqual(['On']);
    Reflect.set(host, 'showState', false);
    await rendered();
    expect(host.shadowRoot?.querySelector('[part="state"]')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'name', 'optional', 'required', 'value'],
});
