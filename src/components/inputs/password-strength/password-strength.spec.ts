import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { allInside, enter, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import '../password-input/password-input.tsx';
import './password-strength.tsx';
import type { PasswordRule } from './password-strength.types.ts';
import { samples } from './password-strength.samples.ts';

checkContract(import.meta.dirname, samples);

const RULES: PasswordRule[] = [
  { text: 'Four characters', pattern: '.{4,}' },
  { text: 'A number', pattern: '[0-9]' },
];

afterEach(() => {
  vi.useRealTimers();
});

const metOf = (host: HTMLElement): boolean[] => allInside(host, '[part="rule"]').map((rule) => rule.textContent.endsWith(', met'));
const spoken = (host: HTMLElement): string | undefined => textsOf(host, '[aria-live]')[0];

async function following(html: string, rules: PasswordRule[] = RULES): Promise<HTMLElement> {
  await mount(html);
  const host = present(document.querySelector<HTMLElement & { rules: PasswordRule[] }>('cf-password-strength'));
  host.rules = rules;
  await rendered();
  await rendered();
  return host;
}

describe('password-strength', () => {
  it('marks each rule as the user types, and takes the mark away again', async () => {
    const host = await following('<cf-password-strength><input type="password"></cf-password-strength>');
    const field = present(host.querySelector('input'));
    for (const [text, met] of [
      ['', [false, false]],
      ['abcd', [true, false]],
      ['abc4', [true, true]],
      ['4', [false, true]],
    ] as const) {
      await enter(field, text);
      expect(metOf(host)).toEqual(met);
    }
  });

  it('reads what is in the field when the page loads, and says nothing about it', async () => {
    const host = await following('<cf-password-strength><label>New <input value="abc4"></label></cf-password-strength>');
    expect(metOf(host)).toEqual([true, true]);
    expect(spoken(host)).toBe('');
  });

  it('follows the field that "for" names, and another field when "for" changes', async () => {
    const host = await following('<cf-password-strength for="one"></cf-password-strength><input id="one" value="abcd"><input id="two" value="4">');
    expect(metOf(host)).toEqual([true, false]);
    host.setAttribute('for', 'two');
    await rendered();
    await rendered();
    expect(metOf(host)).toEqual([false, true]);
    await enter(present(document.querySelector<HTMLElement>('#one')), 'abc4');
    expect(metOf(host)).toEqual([false, true]);
  });

  it('checks the password again when the rules change', async () => {
    const host = await following('<cf-password-strength><input value="abcd"></cf-password-strength>');
    (host as HTMLElement & { rules: PasswordRule[] }).rules = [
      { text: 'Five characters', pattern: '.{5,}' },
      { text: 'A letter', pattern: '\\p{L}' },
    ];
    await rendered();
    expect(metOf(host)).toEqual([false, true]);
  });

  it('meets no rule with an empty field, even a rule about what must not be there', async () => {
    const host = await following('<cf-password-strength><input></cf-password-strength>', [{ text: 'No spaces', pattern: '^[^ ]*$' }]);
    expect(metOf(host)).toEqual([false]);
    await enter(present(host.querySelector('input')), 'a');
    expect(metOf(host)).toEqual([true]);
  });

  it('keeps a rule with a pattern that is not valid unmet, and checks the others', async () => {
    const host = await following('<cf-password-strength><input value="abc4"></cf-password-strength>', [{ text: 'Broken', pattern: '[' }, ...RULES]);
    expect(metOf(host)).toEqual([false, true, true]);
  });

  it('tells a screen reader how many rules are met once the user stops typing, and never the password', async () => {
    const host = await following('<cf-password-strength><input></cf-password-strength>');
    const field = present(host.querySelector('input'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await enter(field, 'abcd');
    vi.advanceTimersByTime(900);
    await enter(field, 'abcde');
    vi.advanceTimersByTime(900);
    await rendered();
    expect(spoken(host)).toBe('');
    vi.advanceTimersByTime(100);
    await rendered();
    expect(spoken(host)).toBe('The password meets 1 of 2 rules');
    await enter(field, 'abcd4');
    vi.advanceTimersByTime(1000);
    await rendered();
    expect(spoken(host)).toBe('The password meets every rule');
    expect(present(host.shadowRoot).innerHTML).not.toContain('abcd');
  });

  it('tells a screen reader nothing when the page loads, or when the user types in a field it no longer follows', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const host = await following('<cf-password-strength for="one"></cf-password-strength><input id="one" value="abcd"><input id="two" value="4">');
    vi.advanceTimersByTime(1000);
    host.setAttribute('for', 'two');
    await rendered();
    await enter(present(document.querySelector<HTMLElement>('#one')), 'abc4');
    vi.advanceTimersByTime(1000);
    await rendered();
    expect(spoken(host)).toBe('');
  });

  it('shows no heading when there are no rules', async () => {
    expect(allInside(await following('<cf-password-strength><input></cf-password-strength>', []), '[part="heading"]')).toEqual([]);
  });

  it('follows a field that the page puts in later', async () => {
    const host = await following('<cf-password-strength></cf-password-strength>');
    host.innerHTML = '<input type="password" value="abcd">';
    await send(inside(host, 'slot'), new Event('slotchange'));
    expect(metOf(host)).toEqual([true, false]);
    await enter(present(host.querySelector('input')), 'abc4');
    expect(metOf(host)).toEqual([true, true]);
  });
});
