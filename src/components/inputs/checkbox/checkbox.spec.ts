import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './checkbox.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './checkbox.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { heard, inside, send } from '../../../../spec-support/user.ts';
import { liveChecked } from '../../../shared/live.ts';

describe('checkbox', () => {
  it('renders cf-checkbox with its defaults', async () => {
    const host = await mount('<cf-checkbox></cf-checkbox>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const call = (host: HTMLElement, name: string, ...values: SettingValue[]): SettingValue =>
  Reflect.apply(Reflect.get(host, name) as (...all: SettingValue[]) => SettingValue, host, values);

describe('how a checkbox works in a form', () => {
  it('checked by a person, fires input and change once, clears the mixed state, and sends its value only while checked', async () => {
    const host = await mountElement('cf-checkbox', { name: 'agree', value: 'yes', indeterminate: true });
    const field = inside<HTMLInputElement>(host, 'input');
    const inputs = heard(host, 'input');
    // What a page reads while it handles the input event.
    const mixed: SettingValue[] = [];
    host.addEventListener('input', () => {
      mixed.push(Reflect.get(host, 'indeterminate'));
    });
    const changes = heard(host, 'change');
    expect(internalsOf(host).value).toBeNull();
    field.checked = true;
    await send(field, new Event('input', { bubbles: true, composed: true }));
    await send(field, new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'checked'), internalsOf(host).value, inputs.length, changes.length]).toEqual([true, 'yes', 1, 1]);
    expect(mixed).toEqual([false]);
    field.checked = false;
    await send(field, new Event('input', { bubbles: true, composed: true }));
    await send(field, new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'checked'), internalsOf(host).value, changes.length]).toEqual([false, null, 2]);
  });

  it('shows the mixed state on the native input until a person checks it, and goes back on reset', async () => {
    const host = await mountElement('cf-checkbox', { indeterminate: true });
    const field = inside<HTMLInputElement>(host, 'input');
    expect(field.indeterminate).toBe(true);
    field.checked = true;
    await send(field, new Event('change', { bubbles: true }));
    expect([Reflect.get(host, 'indeterminate'), field.indeterminate]).toEqual([false, false]);
    Reflect.set(host, 'indeterminate', true);
    call(host, 'formResetCallback');
    await rendered();
    expect([Reflect.get(host, 'indeterminate'), field.indeterminate, Reflect.get(host, 'checked')]).toEqual([false, false, false]);
  });

  it('goes back to its first state on reset, and takes a restored state', async () => {
    const host = await mount('<cf-checkbox checked value="yes"></cf-checkbox>');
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

  it('is invalid while it is required and not checked', async () => {
    const host = await mountElement('cf-checkbox', { required: true });
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
    const field = inside<HTMLInputElement>(host, 'input');
    field.checked = true;
    await send(field, new Event('change', { bubbles: true }));
    expect(internalsOf(host).validity['valueMissing']).toBeUndefined();
  });
});

describe('the controls that keep what the user did', () => {
  it('put the checked state of the drawing back on a checkbox that the user changed', () => {
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = true;
    liveChecked(false)(box);
    expect(box.checked).toBe(false);
    liveChecked(false)(box);
    expect(box.checked).toBe(false);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'indeterminate', 'name', 'value'],
});
