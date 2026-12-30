import { describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './text-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkTextLimit } from '../../../../spec-support/text-limit.ts';
import { samples } from './text-input.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, enter, heard, inside, press, send } from '../../../../spec-support/user.ts';

describe('text-input', () => {
  it('renders cf-text-input with its defaults', async () => {
    const host = await mount('<cf-text-input></cf-text-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

const call = (host: HTMLElement, name: string, ...values: SettingValue[]): SettingValue =>
  Reflect.apply(Reflect.get(host, name) as (...all: SettingValue[]) => SettingValue, host, values);

// The text input stands for every control whose value is one text: all of them take this from the same base class.
describe('how a text field works in a form', () => {
  it('sends what is typed at once, and tells the page once when the person commits it', async () => {
    const host = await mountElement('cf-text-input', { name: 'city' });
    const field = inside<HTMLInputElement>(host, 'input');
    let changes = 0;
    host.addEventListener('change', () => {
      changes += 1;
    });
    await enter(field, 'Denver');
    expect([Reflect.get(host, 'value'), internalsOf(host).value, changes]).toEqual(['Denver', 'Denver', 0]);
    await send(field, new Event('change', { bubbles: true }));
    expect(changes).toBe(1);
  });

  it('goes back to its first value on reset, even right after typing, and takes a restored value', async () => {
    const host = await mount('<cf-text-input value="Boise"></cf-text-input>');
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
    const host = await mountElement('cf-text-input', { label: 'City', hint: 'As on the letter', error: 'Enter a city' });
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
    const host = await mountElement('cf-text-input', { name: 'city' });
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
    const host = await mountElement('cf-text-input', { required: true });
    expect(internalsOf(host).validity['valueMissing']).toBe(true);
  });
});

describe('the icon and the clear button of a text input', () => {
  it('clears the text, tells the page, and puts the focus in the input', async () => {
    const host = await mountElement('cf-text-input', { label: 'City', clearable: true, value: 'Denver' });
    const told = [heard(host, 'input'), heard(host, 'change')];
    const clear = inside(host, '[part="clear"]');
    expect(clear.getAttribute('aria-label')).toBe('Clear City');
    await click(clear);
    const input = inside<HTMLInputElement>(host, 'input');
    expect([Reflect.get(host, 'value'), input.value, internalsOf(host).value, told.map((one) => one.length)]).toEqual(['', '', '', [1, 1]]);
    expect([allInside(host, '[part="clear"]').length, host.shadowRoot?.activeElement]).toEqual([0, input]);
  });

  it.each([{ clearable: false }, { value: '' }, { disabled: true }, { readonly: true }])(
    'has no clear button when there is nothing it may clear: %o',
    async (settings) => {
      const host = await mountElement('cf-text-input', { label: 'City', clearable: true, value: 'Denver', ...settings });
      expect(allInside(host, '[part="clear"]')).toEqual([]);
    },
  );

  it('keeps the same input and its focus when the clear button comes with the first letter', async () => {
    const host = await mountElement('cf-text-input', { label: 'City', clearable: true, iconStart: 'search' });
    const input = inside<HTMLInputElement>(host, 'input');
    await enter(input, 'D');
    expect([inside(host, 'input') === input, allInside(host, '[part="clear"]').length, allInside(host, '.cf-text-input__icon').length]).toEqual([
      true,
      1,
      1,
    ]);
  });
});

// The text input stands for every field that can take a floating label: all of them draw it in the same base class.
const rests = (host: HTMLElement): boolean => inside(host, '.cf-floating-label').classList.contains('cf-floating-label--resting');

const floating = (settings: Record<string, SettingValue> = {}): Promise<HTMLElement> =>
  mountElement('cf-text-input', { label: 'City', floatingLabel: true, ...settings });

describe('a floating label', () => {
  it('is off unless a page asks for it', async () => {
    const host = await mountElement('cf-text-input', { label: 'City' });
    expect(host.shadowRoot?.querySelector('.cf-floating-label')).toBeNull();
  });

  it('is the label of the input, inside the box, with the hint and the error above the box', async () => {
    const host = await floating({ hint: 'As on the letter', error: 'Enter a city', optional: true });
    const field = inside(host, '.cf-form-field');
    expect([...field.children].map((part) => part.id || part.className.split(' ')[0])).toEqual(['hint', 'error', 'cf-floating-label']);
    expect(inside(host, '.cf-floating-label > label[for="control"]').textContent).toBe('City (optional)');
    expect(inside(host, '.cf-floating-label').querySelector('#control')).not.toBeNull();
  });

  it('rests in the empty box, moves up when there is text, and comes back when the text is gone', async () => {
    const host = await floating();
    const field = inside<HTMLInputElement>(host, 'input');
    expect(rests(host)).toBe(true);
    await enter(field, 'Denver');
    expect([rests(host), inside(host, 'label').textContent]).toEqual([false, 'City']);
    await enter(field, '');
    expect(rests(host)).toBe(true);
  });

  it('keeps the input, so typing the first letter does not lose the focus', async () => {
    const host = await floating();
    const field = inside<HTMLInputElement>(host, 'input');
    await enter(field, 'D');
    expect(inside(host, 'input')).toBe(field);
  });

  it('rests beside a fixed text and not on it', async () => {
    const host = await floating({ prefixText: '$', suffixText: 'a month' });
    expect([...inside(host, '.cf-text-input__wrapper').children].map((part) => part.className.split(' ')[0])).toEqual([
      'cf-text-input__prefix',
      'cf-floating-label',
      'cf-text-input__suffix',
    ]);
    expect(rests(host)).toBe(true);
  });

  it.each([{ hideLabel: true }, { label: '' }, { width: '5' }])('is not drawn in the box where it has no place: %o', async (settings) => {
    const host = await floating(settings);
    expect(host.shadowRoot?.querySelector('.cf-floating-label')).toBeNull();
    expect(inside(host, '.cf-form-field').firstElementChild?.id).toBe('label');
  });
});

checkTextLimit('cf-text-input');

describe('the events of a field', () => {
  it('carry its answer while the person types, when the change is finished, and what a check finds', async () => {
    const host = await mountElement('cf-text-input', { label: 'Name', required: true });
    const [typed, changed, wrong] = ['cf-input', 'cf-change', 'cf-invalid'].map((name) => heard(host, name));
    const input = inside<HTMLInputElement>(host, 'input');
    await enter(input, 'Dana');
    await send(input, new Event('change', { bubbles: true }));
    await send(host, new Event('invalid'));
    expect(typed).toContainEqual({ value: 'Dana' });
    expect(changed).toEqual([{ value: 'Dana' }]);
    expect(wrong).toEqual([{ message: expect.any(String) }]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['characterCount', 'optional', 'overLimit'],
  parts: ['cut'],
  classes: ['cf-text-input--width-20', 'cf-text-input--width-5'],
});
