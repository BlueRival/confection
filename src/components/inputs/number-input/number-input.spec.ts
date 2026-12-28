import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import './number-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { enter, heard, inside, press, send, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './number-input.samples.ts';

interface NumberHost extends HTMLElement {
  formResetCallback(): void;
  value: string;
}

// The number field, and its native input.
async function field(settings: Record<string, SettingValue> = {}): Promise<{ host: NumberHost; input: HTMLInputElement }> {
  const host = await mountElement<NumberHost>('cf-number-input', { label: 'Amount', name: 'amount', ...settings });
  return { host, input: inside<HTMLInputElement>(host, '#control') };
}
const blur = (input: HTMLElement): Promise<FocusEvent> => send(input, new FocusEvent('blur'));
const shown = (host: HTMLElement): string => textsOf(host, '.cf-inline-validation-message')[0] ?? '';

describe('number-input', () => {
  it('renders cf-number-input with its defaults', async () => {
    const host = await mount('<cf-number-input></cf-number-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('tells the page of each change, and submits a valid entry as the plain number', async () => {
    const { host, input } = await field();
    const [inputs, changes] = [heard(host, 'input'), heard(host, 'change')];
    await enter(input, '1,250.5');
    expect([host.value, internalsOf(host).value, inputs.length]).toEqual(['1250.5', '1250.5', 1]);
    expect(input.value).toBe('1,250.5');
    await send(input, new Event('change', { bubbles: true }));
    expect(changes).toHaveLength(1);
    await enter(input, '12abc');
    expect(internalsOf(host).value).toBe('12abc');
    expect(input.value).toBe('12abc');
  });

  it('reads a number with the marks of the language, and gives examples written in them', async () => {
    defineLanguage('es', spanish);
    const { host, input } = await field({ lang: 'es', min: 10 });
    await enter(input, '1.250,5');
    expect(internalsOf(host).value).toBe('1250.5');
    const messages: string[] = [];
    for (const text of ['1,250.5', '5,5']) {
      await enter(input, text);
      await blur(input);
      messages.push(shown(host));
    }
    expect(messages).toEqual(['Error: Ingrese un número con dígitos, como 1250 o 12,5', 'Error: Ingrese un número igual o mayor que 10']);
  });

  it('shows a number that the page gives with the marks of the page, and writes what was typed anew when they change', async () => {
    const { host, input } = await field({ value: '1250.75' });
    host.dataset['formats'] = 'europe';
    await vi.waitFor(() => expect(input.value).toBe('1250,75'));
    expect([internalsOf(host).value, internalsOf(host).validationMessage]).toEqual(['1250.75', '']);
    await enter(input, '2.000,5');
    expect([input.value, host.value]).toEqual(['2.000,5', '2000.5']);
    host.dataset['formats'] = 'us';
    await vi.waitFor(() => expect(input.value).toBe('2000.5'));
    // Text that is no number here stays an error, though it is one elsewhere.
    host.dataset['formats'] = 'europe';
    await enter(input, '12.5');
    expect(internalsOf(host).validationMessage).not.toBe('');
  });

  it('checks the entry when the person leaves the field, and says what to fix', async () => {
    const { host, input } = await field({ min: 10, max: 1000 });
    const messages: string[] = [];
    for (const text of ['abc', '15', '5', '1,001', '10', '1,000']) {
      await enter(input, text);
      await blur(input);
      messages.push(shown(host));
    }
    expect(messages).toEqual([
      'Error: Enter a number using digits, such as 1,250 or 12.5',
      '',
      'Error: Enter a number that is 10 or more',
      'Error: Enter a number that is 1,000 or less',
      '',
      '',
    ]);
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });

  it('asks for a whole number when integer is set, shows no error before the first check, and clears it as the entry becomes right', async () => {
    const { host, input } = await field({ integer: true });
    await enter(input, '2.5');
    expect(shown(host)).toBe('');
    await blur(input);
    expect([shown(host), input.getAttribute('aria-invalid'), input.inputMode]).toEqual([
      'Error: Enter a whole number with no decimal part',
      'true',
      'numeric',
    ]);
    await enter(input, '3.5');
    expect(shown(host)).not.toBe('');
    await enter(input, '25');
    expect([shown(host), input.getAttribute('aria-invalid')]).toEqual(['', null]);
    await enter(input, 'x');
    expect(shown(host)).toBe('');
    await blur(input);
    expect(shown(host)).toBe('Error: Enter a whole number using digits, such as 1,250');
  });

  it('is not valid when it is required and empty, or when the entry is wrong, and is valid when empty and optional', async () => {
    const { host, input } = await field({ required: true });
    expect([internalsOf(host).validationMessage, internalsOf(host).validity['valueMissing']]).toEqual(['Enter a number', true]);
    await enter(input, '7x');
    expect([internalsOf(host).validity['customError'], internalsOf(host).validity['valueMissing']]).toEqual([true, undefined]);
    await enter(input, '7');
    expect(internalsOf(host).validationMessage).toBe('');
    const open = await field();
    expect(internalsOf(open.host).validationMessage).toBe('');
    const bad = await field({ error: 'Taken' });
    expect(internalsOf(bad.host).validationMessage).toBe('Taken');
    expect(shown(bad.host)).toBe('Error: Taken');
  });

  it('submits its form on Enter, shows the problem first, and does nothing outside a form', async () => {
    const { host, input } = await field({ required: true });
    const form = document.createElement('form');
    const submits = heard(form, 'submit');
    document.body.replaceChildren(form);
    form.append(host);
    await press(input, 'Enter');
    expect(shown(host)).toBe('Error: Enter a number');
    await enter(input, '3');
    const last = await press(input, 'Enter');
    expect([submits.length > 0, last.defaultPrevented]).toEqual([true, true]);
    const alone = await field();
    expect((await press(alone.input, 'Enter')).defaultPrevented).toBe(false);
  });

  it('shows the problem when its form reports it invalid, and clears it on reset', async () => {
    const { host, input } = await field({ required: true });
    await send(host, new Event('invalid'));
    expect(shown(host)).toBe('Error: Enter a number');
    await enter(input, '4');
    host.formResetCallback();
    await send(host, new Event('x'));
    expect([host.value, shown(host)]).toEqual(['', '']);
  });

  it('shows the prefix and suffix, blocks typing when read only, and is not editable when disabled', async () => {
    const { host, input } = await field({ prefixText: '$', suffixText: 'USD', size: 'sm', width: '10', readonly: true, placeholder: '0.00' });
    expect(textsOf(host, '.cf-text-input__prefix, .cf-text-input__suffix')).toEqual(['$', 'USD']);
    expect([
      input.readOnly,
      input.placeholder,
      input.classList.contains('cf-text-input--sm'),
      input.classList.contains('cf-text-input--width-10'),
    ]).toEqual([true, '0.00', true, true]);
    const off = await field({ disabled: true });
    expect(off.input.disabled).toBe(true);
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-number-input', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([await rests({}), await rests({ value: '12' })]).toEqual([true, false]);
});

checkContract(import.meta.dirname, samples, {
  settings: ['floatingLabel', 'max', 'min', 'optional', 'value'],
});
