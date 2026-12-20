import { describe, expect, it, vi } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './password-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './password-input.samples.ts';
import { internalsOf } from '../../../../spec-support/setup.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { click, enter, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('password-input', () => {
  it('renders cf-password-input with its defaults', async () => {
    const host = await mount('<cf-password-input></cf-password-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('how a person shows and hides a password', () => {
  it('shows the characters and hides them again, says so, and puts the focus back in the field', async () => {
    const host = await mountElement('cf-password-input', { label: 'Password' });
    const [field, toggle] = [inside<HTMLInputElement>(host, 'input'), inside(host, '[part="toggle"]')];
    expect([field.type, toggle.textContent, toggle.getAttribute('aria-label')]).toEqual(['password', 'Show', 'Show password']);
    await click(toggle);
    expect([field.type, toggle.getAttribute('aria-label'), textsOf(host, '[role="status"]')]).toEqual(['text', 'Hide password', ['Password shown']]);
    expect(host.shadowRoot?.activeElement).toBe(field);
    await click(toggle);
    expect([field.type, textsOf(host, '[role="status"]')]).toEqual(['password', ['Password hidden']]);
  });

  it('hides the password and sends the typed text when Enter submits the form', async () => {
    const form = await mount<HTMLFormElement>('<form><cf-password-input shown></cf-password-input></form>');
    const host = present(form.querySelector('cf-password-input')) as HTMLElement;
    await vi.waitFor(() => expect(host.classList.contains('hydrated')).toBe(true));
    const submit = vi.spyOn(form, 'requestSubmit').mockReturnValue(undefined);
    const field = inside<HTMLInputElement>(host, 'input');
    await enter(field, 'open sesame');
    await press(field, 'a');
    await press(field, 'Enter', { isComposing: true });
    expect([submit.mock.calls.length, field.type]).toEqual([0, 'text']);
    expect((await press(field, 'Enter')).defaultPrevented).toBe(true);
    expect([submit.mock.calls.length, field.type, internalsOf(host).value]).toEqual([1, 'password', 'open sesame']);
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-password-input', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([await rests({}), await rests({ value: 'secret' })]).toEqual([true, false]);
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'value'],
});
