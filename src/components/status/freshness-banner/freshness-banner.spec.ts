import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './freshness-banner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './freshness-banner.samples.ts';

describe('freshness-banner', () => {
  it('renders bx-freshness-banner with its defaults', async () => {
    const host = await mount('<bx-freshness-banner></bx-freshness-banner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['detail', 'late'],
});
