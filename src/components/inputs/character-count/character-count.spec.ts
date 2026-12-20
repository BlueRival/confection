import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './character-count.tsx';
import '../textarea/textarea.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './character-count.samples.ts';
import { enter, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';

describe('character-count', () => {
  it('renders cf-character-count with its defaults', async () => {
    const host = await mount('<cf-character-count></cf-character-count>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => {
  vi.useRealTimers();
});

const countOf = (host: HTMLElement): string | undefined => textsOf(host, '[part="count"]')[0];
const spoken = (host: HTMLElement): string | undefined => textsOf(host, '[aria-live]')[0];
async function counted(html: string): Promise<HTMLElement> {
  await mount(html);
  await rendered();
  const host = present(document.querySelector<HTMLElement>('cf-character-count'));
  await vi.waitFor(() => expect(host.classList.contains('hydrated')).toBe(true));
  await rendered();
  return host;
}

describe('how the count follows the field', () => {
  it('counts what is in the field and what is typed, with the right word, and says when there is too much', async () => {
    const host = await counted('<cf-character-count><label>Note <textarea maxlength="5">abc</textarea></label></cf-character-count>');
    const field = present(host.querySelector('textarea'));
    expect(countOf(host)).toBe('2 characters remaining');
    for (const [text, count] of [
      ['abcd', '1 character remaining'],
      ['abcde', '0 characters remaining'],
      ['abcdef', '1 character too many'],
      ['abcdefg', '2 characters too many'],
    ] as const) {
      await enter(field, text);
      expect(countOf(host)).toBe(count);
    }
  });

  it('counts the text that the page sets on a library field by code later', async () => {
    const host = await counted('<cf-character-count limit="10"><cf-textarea label="Note"></cf-textarea></cf-character-count>');
    Reflect.set(present(host.querySelector('cf-textarea')), 'value', 'abcd');
    await vi.waitFor(() => expect(countOf(host)).toBe('6 characters remaining'));
  });

  it('tells a screen reader only near the limit, and only once the person stops typing', async () => {
    const host = await counted('<cf-character-count limit="30"><input></cf-character-count>');
    const field = present(host.querySelector('input'));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await enter(field, 'a');
    vi.advanceTimersByTime(1000);
    await rendered();
    expect(spoken(host)).toBe('');
    await enter(field, 'abcdefghij');
    vi.advanceTimersByTime(900);
    await enter(field, 'abcdefghijk');
    vi.advanceTimersByTime(900);
    await rendered();
    expect(spoken(host)).toBe('');
    vi.advanceTimersByTime(100);
    await rendered();
    expect(spoken(host)).toBe('19 characters remaining');
  });

  it('counts the field that "for" names, and another field when "for" changes', async () => {
    const host = await counted(
      '<cf-character-count for="one" limit="10"></cf-character-count><input id="one" value="abc"><input id="two" value="a">',
    );
    expect(countOf(host)).toBe('7 characters remaining');
    host.setAttribute('for', 'two');
    await rendered();
    await rendered();
    expect(countOf(host)).toBe('9 characters remaining');
    await enter(present(document.querySelector<HTMLElement>('#one')), 'abcdef');
    expect(countOf(host)).toBe('9 characters remaining');
  });

  it('says nothing for a field with no limit', async () => {
    expect(countOf(await counted('<cf-character-count><input value="abc"></cf-character-count>'))).toBe('');
  });

  it('follows a field that the page puts in later', async () => {
    const host = await counted('<cf-character-count limit="10"></cf-character-count>');
    host.innerHTML = '<input value="abcd">';
    await send(inside(host, 'slot'), new Event('slotchange'));
    expect(countOf(host)).toBe('6 characters remaining');
    await enter(present(host.querySelector('input')), 'abcde');
    expect(countOf(host)).toBe('5 characters remaining');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['for'],
  classes: ['cf-character-count--over'],
});
