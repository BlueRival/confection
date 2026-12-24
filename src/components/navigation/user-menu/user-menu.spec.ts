import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import './user-menu.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './user-menu.samples.ts';

describe('user-menu', () => {
  it('renders cf-user-menu with its defaults', async () => {
    const host = await mount('<cf-user-menu></cf-user-menu>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('what a user menu does differently from a dropdown menu', () => {
  it.each([
    { name: 'Jordan Rivera', initials: 'JR' },
    { name: '  sam   lee  patel ', initials: 'SP' },
    { name: 'alex', initials: 'A' },
    { name: '', initials: '' },
  ])('shows "$initials" in the avatar for the name "$name"', async ({ name, initials }) => {
    const host = await mountElement('cf-user-menu', { name });
    expect(textsOf(host, '[part="avatar"]')).toEqual([initials]);
  });

  it('names the button in the language of the page', async () => {
    defineLanguage('es', spanish);
    const host = await mountElement('cf-user-menu', { name: 'Jordan Rivera', lang: 'es' });
    expect(textsOf(host, '[part="trigger"] > span:not([part="avatar"])').join('')).toBe('Jordan Rivera, menú de la cuenta');
  });

  it('starts the button name with the visible name, hides the name beside the avatar when asked, and keeps it for a screen reader', async () => {
    const host = await mountElement('cf-user-menu', { name: 'Jordan Rivera' });
    const named = (): string => textsOf(host, '[part="trigger"] > span:not([part="avatar"])').join('');
    expect(named()).toBe('Jordan Rivera, account menu');
    expect(inside(host, '[part="avatar"]').getAttribute('aria-hidden')).toBe('true');
    expect(allInside(host, '.cf-user-menu__name')).toHaveLength(1);
    Reflect.set(host, 'avatarOnly', true);
    await rendered();
    expect(allInside(host, '.cf-user-menu__name')).toHaveLength(0);
    expect(named()).toBe('Jordan Rivera, account menu');
  });

  it('shows the name and the account above the list, and no account line when there is none', async () => {
    const host = await mountElement('cf-user-menu', { name: 'Jordan Rivera', account: 'Records team' });
    expect(textsOf(host, '[part="identity"] span')).toEqual(['Jordan Rivera', 'Records team']);
    Reflect.set(host, 'account', '');
    await rendered();
    expect(textsOf(host, '[part="identity"] span')).toEqual(['Jordan Rivera']);
  });

  it('offers Settings and Sign out when no items are given, and tells the page sign-out once when it is chosen', async () => {
    const host = await mountElement('cf-user-menu', { name: 'Jordan Rivera' });
    const chosen = heard(host, 'cf-select');
    const trigger = inside(host, '[part="trigger"]');
    expect([textsOf(host, '[role="menuitem"]'), allInside(host, '[role="separator"]')]).toEqual([['Settings', 'Sign out'], [expect.anything()]]);
    expect([trigger.getAttribute('aria-expanded'), host.getAttribute('align'), host.getAttribute('variant')]).toEqual(['false', 'end', 'tertiary']);
    await press(trigger, 'ArrowUp');
    expect(host.shadowRoot?.activeElement?.textContent).toBe('Sign out');
    await click(present(allInside(host, '[role="menuitem"]')[1]));
    expect([chosen, host.hasAttribute('open')]).toEqual([[{ value: 'sign-out' }], false]);
  });
});

// The samples of the dropdown menu show these parts, which come from the same file.
checkContract(import.meta.dirname, samples, { parts: ['heading', 'shortcut', 'mark'] });
