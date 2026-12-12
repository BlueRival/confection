import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './textarea.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './textarea.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { enter, inside, textsOf } from '../../../../spec-support/user.ts';

describe('textarea', () => {
  it('renders bx-textarea with its defaults', async () => {
    const host = await mount('<bx-textarea></bx-textarea>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => { vi.useRealTimers(); });

describe('how a textarea counts what is typed', () => {
  it('counts down with the right word, marks too much, and tells a screen reader near the limit once typing stops', async () => {
    const host = await mountElement('bx-textarea', { maxlength: 30, characterCount: true });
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
    expect([count(), inside(host, '[part="count"]').classList.contains('bx-textarea__count--over')]).toEqual(['2 characters too many', true]);
  });

  it('draws no count without a maximum length', async () => {
    const host = await mountElement('bx-textarea', { characterCount: true });
    expect(textsOf(host, '[part="count"]')).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['characterCount', 'optional', 'value'],
  classes: ['bx-textarea__count--over'],
});
