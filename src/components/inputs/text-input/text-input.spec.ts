import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './text-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './text-input.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { enter, inside, press, send } from '../../../../spec-support/user.ts';

describe('text-input', () => {
  it('renders bx-text-input with its defaults', async () => {
    const host = await mount('<bx-text-input></bx-text-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const call = (host: HTMLElement, name: string, ...values: unknown[]): unknown => Reflect.apply(Reflect.get(host, name) as (...all: unknown[]) => unknown, host, values);

// The text input stands for every control whose value is one text: all of them take this from the same base class.
describe('how a text field works in a form', () => {
  it('sends what is typed at once, and tells the page once when the person commits it', async () => {
    const host = await mountElement('bx-text-input', { name: 'city' });
    const field = inside<HTMLInputElement>(host, 'input');
    let changes = 0;
    host.addEventListener('change', () => { changes += 1; });
    await enter(field, 'Denver');
    expect([Reflect.get(host, 'value'), internalsOf(host).value, changes]).toEqual(['Denver', 'Denver', 0]);
    await send(field, new Event('change', { bubbles: true }));
    expect(changes).toBe(1);
  });

  it('goes back to its first value on reset, even right after typing, and takes a restored value', async () => {
    const host = await mount('<bx-text-input value="Boise"></bx-text-input>');
    const field = inside<HTMLInputElement>(host, 'input');
    field.value = 'Denver';
    field.dispatchEvent(new InputEvent('input', { bubbles: true }));
    call(host, 'formResetCallback');
    await rendered();
    await rendered();
    expect([Reflect.get(host, 'value'), field.value, internalsOf(host).value]).toEqual(['Boise', 'Boise', 'Boise']);
    call(host, 'formStateRestoreCallback', 'Salem');
    expect(Reflect.get(host, 'value')).toBe('Salem');
    call(host, 'formStateRestoreCallback', null);
    expect(Reflect.get(host, 'value')).toBe('');
  });

  it('is invalid with an error, which a screen reader hears with the hint, and is blocked with its fieldset', async () => {
    const host = await mountElement('bx-text-input', { label: 'City', hint: 'As on the letter', error: 'Enter a city' });
    const field = inside(host, 'input');
    expect([field.getAttribute('aria-invalid'), field.getAttribute('aria-describedby')]).toEqual(['true', 'hint error']);
    expect([internalsOf(host).validity, internalsOf(host).validationMessage]).toEqual([{ customError: true }, 'Enter a city']);
    Reflect.set(host, 'error', '');
    call(host, 'formDisabledCallback', true);
    await rendered();
    expect([internalsOf(host).validity, field.hasAttribute('aria-invalid'), field.hasAttribute('disabled')]).toEqual([{}, false, true]);
  });

  it('submits its form on Enter with the value typed so far, but not while the person composes a character', async () => {
    const form = document.createElement('form');
    const requested = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const host = await mountElement('bx-text-input', { name: 'city' });
    document.body.append(form);
    form.append(host);
    await rendered();
    const field = inside<HTMLInputElement>(host, 'input');
    await enter(field, 'Denver');
    const composing = await press(field, 'Enter', { isComposing: true });
    const letter = await press(field, 'a');
    expect([requested.mock.calls.length, composing.defaultPrevented, letter.defaultPrevented]).toEqual([0, false, false]);
    const entered = await press(field, 'Enter');
    expect([requested.mock.calls.length, entered.defaultPrevented, internalsOf(host).value]).toEqual([1, true, 'Denver']);
  });

  it('is invalid while it is required and empty', async () => {
    const host = await mountElement('bx-text-input', { required: true });
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'size', 'value'],
  classes: ['bx-text-input--width-20', 'bx-text-input--width-5'],
});
