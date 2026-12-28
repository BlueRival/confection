import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './textarea.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkTextLimit } from '../../../../spec-support/text-limit.ts';
import { samples } from './textarea.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { enter, inside, textsOf } from '../../../../spec-support/user.ts';

describe('textarea', () => {
  it('renders cf-textarea with its defaults', async () => {
    const host = await mount('<cf-textarea></cf-textarea>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => {
  vi.useRealTimers();
});

describe('how a textarea counts what is typed', () => {
  it('counts down with the right word, marks too much, and tells a screen reader near the limit once typing stops', async () => {
    const host = await mountElement('cf-textarea', { maxlength: 30, characterCount: 'always' });
    const field = inside<HTMLTextAreaElement>(host, 'textarea');
    const count = (): string | undefined => textsOf(host, '[part="count"]')[0];
    const spoken = (): string | undefined => textsOf(host, '[aria-live]')[0];
    expect(count()).toBe('30 characters remaining');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await enter(field, 'abc');
    vi.advanceTimersByTime(1000);
    await rendered();
    expect([count(), spoken()]).toEqual(['27 characters remaining', '']);
    await enter(field, 'x'.repeat(29));
    expect([count(), spoken()]).toEqual(['1 character remaining', '']);
    vi.advanceTimersByTime(1000);
    await rendered();
    expect(spoken()).toBe('1 character remaining');
    await enter(field, 'x'.repeat(32));
    expect([count(), inside(host, '[part="count"]').classList.contains('cf-character-count--over')]).toEqual(['2 characters too many', true]);
  });

  it('draws no count without a maximum length', async () => {
    const host = await mountElement('cf-textarea', { characterCount: 'always' });
    expect(textsOf(host, '[part="count"]')).toEqual([]);
  });
});

// What a floating label does is checked in the text input. This checks when the label of this field rests in its box.
const rests = async (settings: Record<string, SettingValue>): Promise<boolean> => {
  const box = inside(await mountElement('cf-textarea', { label: 'Answer', floatingLabel: true, ...settings }), '.cf-floating-label');
  expect(box.querySelector('#control')).not.toBeNull();
  return box.classList.contains('cf-floating-label--resting');
};

it('rests a floating label in the box only while the field is empty', async () => {
  expect([await rests({}), await rests({ value: 'Two lines' })]).toEqual([true, false]);
});

checkTextLimit('cf-textarea');

checkContract(import.meta.dirname, samples, {
  settings: ['characterCount', 'optional', 'overLimit', 'value'],
  parts: ['cut'],
});
