import { afterEach, describe, expect, it, vi } from 'vitest';
import { announce } from '../../../shared/live-region-announcer/live-region-announcer.helpers.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './live-region-announcer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './live-region-announcer.samples.ts';
import { heard, textsOf } from '../../../../spec-support/user.ts';

describe('live-region-announcer', () => {
  it('renders cf-live-region-announcer with its defaults', async () => {
    const host = await mount('<cf-live-region-announcer></cf-live-region-announcer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

interface AnnouncerHost extends HTMLElement {
  announce(message: string, politeness?: string): Promise<void>;
}

afterEach(() => {
  vi.useRealTimers();
});

async function announcer(): Promise<{
  host: AnnouncerHost;
  pass: (ms: number) => ReturnType<typeof vi.advanceTimersByTimeAsync>;
  regions: () => string[];
}> {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const host = await mount<AnnouncerHost>('<cf-live-region-announcer></cf-live-region-announcer>');
  return { host, pass: (ms) => vi.advanceTimersByTimeAsync(ms), regions: () => textsOf(host, '[part]') };
}

describe('how messages reach a screen reader', () => {
  it('waits until the region is known, writes the queued messages one at a time, and then empties the region', async () => {
    const { host, pass, regions } = await announcer();
    const said = heard(host, 'cf-announce');
    await host.announce('Saved');
    await host.announce('Saved');
    await pass(200);
    expect(regions()).toEqual(['', '']);
    await pass(100);
    expect([regions(), said]).toEqual([['Saved', ''], [{ message: 'Saved', politeness: 'polite' }]]);
    await pass(100);
    expect(regions()).toEqual(['', '']);
    await pass(100);
    expect([regions(), said.length]).toEqual([['Saved', ''], 2]);
    await pass(4900);
    expect(regions()).toEqual(['Saved', '']);
    await pass(400);
    expect(regions()).toEqual(['', '']);
  });

  it('writes an assertive message at once in its own region, and reads an unknown politeness as polite', async () => {
    const { host, pass, regions } = await announcer();
    await host.announce('One of many');
    await host.announce('Connection lost', 'assertive');
    await pass(300);
    expect(regions()).toEqual(['One of many', 'Connection lost']);
    await host.announce('Back online', 'loud');
    await pass(400);
    expect(regions()).toEqual(['Back online', 'Connection lost']);
  });

  it('places no announcer on the page for a message with no words', async () => {
    const { host } = await announcer();
    host.remove();
    announce('   ');
    announce(null);
    expect(document.querySelector('cf-live-region-announcer')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['cf-live-region-announcer', 'cf-live-region-announcer__region'],
});
