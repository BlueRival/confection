import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import type { FormValue } from '../../../shared/form-state.ts';
import './one-time-code-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { allInside, enter, heard, inside, press } from '../../../../spec-support/user.ts';
import { samples } from './one-time-code-input.samples.ts';

interface CodeHost extends HTMLElement {
  value: string;
}

async function codeInput(settings: Record<string, SettingValue> = {}): Promise<{ host: CodeHost; input: HTMLInputElement }> {
  const host = await mountElement<CodeHost>('cf-one-time-code-input', { label: 'Code', name: 'code', ...settings });
  return { host, input: inside<HTMLInputElement>(host, 'input') };
}

describe('one-time-code-input', () => {
  it('is one text field that a phone can fill from a message, over one box for each character', async () => {
    const { host, input } = await codeInput();
    expect(allInside(host, 'input')).toHaveLength(1);
    expect([input.getAttribute('autocomplete'), input.getAttribute('inputmode'), allInside(host, '.cf-one-time-code-input__box').length]).toEqual([
      'one-time-code',
      'numeric',
      6,
    ]);
    const letters = await codeInput({ characters: 'letters-and-digits', length: 8 });
    expect([letters.input.getAttribute('inputmode'), allInside(letters.host, '.cf-one-time-code-input__box').length]).toEqual(['text', 8]);
  });

  it.each([
    { characters: 'digits', typed: '304 118', value: '304118' },
    { characters: 'digits', typed: '304-118', value: '304118' },
    { characters: 'digits', typed: 'Your code is 304118', value: '304118' },
    { characters: 'digits', typed: '3041189', value: '304118' },
    { characters: 'digits', typed: '30a', value: '30' },
    { characters: 'letters-and-digits', typed: 'K7-Qp', value: 'K7Qp' },
  ])('takes "$typed" as $value when it accepts $characters', async ({ characters, typed, value }) => {
    const { host, input } = await codeInput({ characters });
    await enter(input, typed);
    expect([host.value, input.value, internalsOf(host).value]).toEqual([value, value, value]);
  });

  // A limit on the native field would cut a pasted "304 118" to "304 11" before the space is taken out.
  it('sets no limit on the native field', async () => {
    const { input } = await codeInput();
    expect(input.hasAttribute('maxlength')).toBe(false);
  });

  it('keeps the caret where the person types in the middle of the code', async () => {
    const { input } = await codeInput({ value: '3018' });
    input.value = '30x18';
    input.setSelectionRange(3, 3);
    input.dispatchEvent(new InputEvent('input', { bubbles: true }));
    await rendered();
    expect([input.value, input.selectionStart]).toEqual(['3018', 2]);
  });

  it('says once that the code is complete, each time the last character is filled in', async () => {
    const { host, input } = await codeInput();
    const complete = heard(host, 'cf-complete');
    await enter(input, '30411');
    expect(complete).toEqual([]);
    await enter(input, '304118');
    await enter(input, '3041189');
    expect(complete).toEqual([{ value: '304118' }]);
    await enter(input, '30411');
    await enter(input, '304119');
    expect(complete).toEqual([{ value: '304118' }, { value: '304119' }]);
  });

  it('is not valid while characters are missing, and says how many it needs', async () => {
    const { host, input } = await codeInput({ required: true });
    expect(internalsOf(host).validationMessage).toBe('Enter the 6 digit code');
    await enter(input, '30');
    expect([internalsOf(host).validity, internalsOf(host).validationMessage]).toEqual([{ tooShort: true }, 'Enter all 6 digits of the code']);
    await enter(input, '304118');
    expect(internalsOf(host).validity).toEqual({});
    const letters = await codeInput({ characters: 'letters-and-digits', length: 8, value: 'K7' });
    expect(internalsOf(letters.host).validationMessage).toBe('Enter all 8 characters of the code');
  });

  // A page that submits its form as soon as the code is complete would otherwise be stopped by the field itself.
  it('is valid already when it says that the code is complete', async () => {
    const { host, input } = await codeInput({ required: true });
    const atCompletion: Array<ValidityStateFlags | FormValue> = [];
    host.addEventListener('cf-complete', () => atCompletion.push(internalsOf(host).validity, internalsOf(host).value));
    await enter(input, '304118');
    expect(atCompletion).toEqual([{}, '304118']);
  });

  it('is valid while it is empty and not required', async () => {
    const { host } = await codeInput();
    expect(internalsOf(host).validity).toEqual({});
  });

  it('shows the error of the page before its own', async () => {
    const { host } = await codeInput({ value: '30', error: 'This code has expired' });
    expect([internalsOf(host).validity, internalsOf(host).validationMessage]).toEqual([{ customError: true }, 'This code has expired']);
  });

  it('submits its form on Enter', async () => {
    const form = document.createElement('form');
    const requested = vi.spyOn(form, 'requestSubmit').mockImplementation(() => undefined);
    const { host, input } = await codeInput({ value: '304118' });
    document.body.append(form);
    form.append(host);
    await rendered();
    await press(input, 'Enter');
    expect(requested).toHaveBeenCalledTimes(1);
  });

  it('draws six boxes for a length that is not a whole number above zero', async () => {
    const host = await mount('<cf-one-time-code-input length="4.5"></cf-one-time-code-input>');
    expect(allInside(host, '.cf-one-time-code-input__box')).toHaveLength(6);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['optional', 'value'] });
