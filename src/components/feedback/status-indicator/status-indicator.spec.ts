import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './status-indicator.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './status-indicator.samples.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';

describe('status-indicator', () => {
  it('renders bx-status-indicator with its defaults', async () => {
    const host = await mount('<bx-status-indicator></bx-status-indicator>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

afterEach(() => vi.useRealTimers());

describe('how a status indicator tells a change', () => {
  it('stays silent at first, announces a change with the name, pulses once, and cleans up', async () => {
    const host = await mountElement('bx-status-indicator', { status: 'operational', name: 'Mail' });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    expect([textsOf(host, '[part="announcer"]'), textsOf(host, '[part="label"]')]).toEqual([[''], ['Operational']]);
    Reflect.set(host, 'status', 'outage');
    await rendered();
    expect(textsOf(host, '[part="announcer"]')).toEqual(['Mail: Outage']);
    expect(inside(host, '[part="container"]').classList.contains('bx-status-indicator--changed')).toBe(true);
    await vi.advanceTimersByTimeAsync(1100);
    await rendered();
    expect(inside(host, '[part="container"]').classList.contains('bx-status-indicator--changed')).toBe(false);
    Reflect.set(host, 'status', 'degraded');
    host.remove();
    await vi.advanceTimersByTimeAsync(1100);
  });

  it('shows the word and the detail, and Unknown for a status it does not know', async () => {
    const host = await mountElement('bx-status-indicator', { status: 'bogus', label: 'Checking', detail: 'Since 9:00' });
    expect([textsOf(host, '[part="label"]'), textsOf(host, '[part="detail"]'), inside(host, '[part="container"]').classList.contains('bx-status-indicator--unknown')]).toEqual([['Checking'], ['Since 9:00'], true]);
    Reflect.set(host, 'label', '');
    await rendered();
    expect([textsOf(host, '[part="label"]'), allInside(host, '[part="name"]').length]).toEqual([['Unknown'], 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['glyph'],
  classes: ['bx-status-indicator--maintenance'],
});
