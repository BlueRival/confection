import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './status.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './status.samples.ts';

const look = (host: HTMLElement): string => inside(host, '[part="base"]').className;

afterEach(() => vi.useRealTimers());

describe('status', () => {
  it('says Unknown with its defaults, as text with an icon', async () => {
    const host = await mount('<cf-status></cf-status>');
    expect([textsOf(host, '[part="label"]'), look(host), allInside(host, '[part="icon"]').length]).toEqual([
      ['Unknown'],
      'cf-status cf-status--text cf-status--neutral',
      1,
    ]);
  });

  it.each([
    ['operational', 'Operational', 'success'],
    ['degraded', 'Degraded', 'warning'],
    ['outage', 'Outage', 'error'],
    ['maintenance', 'Maintenance', 'info'],
  ])('brings the word and the tone of the state %s', async (state, word, tone) => {
    const host = await mountElement('cf-status', { state });
    expect([textsOf(host, '[part="label"]'), look(host)]).toEqual([[word], `cf-status cf-status--text cf-status--${tone}`]);
  });

  it('takes a word and a tone of the page, in each form', async () => {
    const host = await mountElement('cf-status', { form: 'pill', label: 'Declined', tone: 'error' });
    expect([inside(host, '[part="label"]').className, allInside(host, '[part="mark"]').length]).toEqual(['cf-status-pill cf-status-pill--error', 0]);
    Reflect.set(host, 'form', 'dot');
    await rendered();
    expect([look(host).split(' ').toSorted(), allInside(host, '.cf-status__dot').length]).toEqual([
      ['cf-status', 'cf-status--dot', 'cf-status--error'],
      1,
    ]);
  });
});

describe('how a status tells a change', () => {
  it('is silent at first, says the new word with the name once, pulses once, and cleans up', async () => {
    const host = await mountElement('cf-status', { state: 'operational', name: 'Mail' });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    expect(textsOf(host, '[part="announcer"]')).toEqual(['']);
    Object.assign(host, { state: 'outage', label: 'Down since 14:32 UTC' });
    await rendered();
    expect([textsOf(host, '[part="announcer"]'), look(host).includes('--changed')]).toEqual([['Mail: Down since 14:32 UTC'], true]);
    await vi.advanceTimersByTimeAsync(1100);
    await rendered();
    expect(look(host)).not.toContain('--changed');
    Reflect.set(host, 'label', 'Back soon');
    await rendered();
    host.remove();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('says nothing when only the detail or the tone changes', async () => {
    const host = await mountElement('cf-status', { label: 'Ready' });
    Object.assign(host, { detail: 'Checked 10:42 AM UTC', tone: 'success' });
    await rendered();
    expect(textsOf(host, '[part="announcer"]')).toEqual(['']);
  });
});

checkContract(import.meta.dirname, samples, { settings: ['tone'] });
