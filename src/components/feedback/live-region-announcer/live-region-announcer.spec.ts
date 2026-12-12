import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './live-region-announcer.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './live-region-announcer.samples.ts';

describe('live-region-announcer', () => {
  it('renders bx-live-region-announcer with its defaults', async () => {
    const host = await mount('<bx-live-region-announcer></bx-live-region-announcer>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-live-region-announcer', 'bx-live-region-announcer__region'],
});
