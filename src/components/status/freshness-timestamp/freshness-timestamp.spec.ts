import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './freshness-timestamp.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './freshness-timestamp.samples.ts';

describe('freshness-timestamp', () => {
  it('renders cf-freshness-timestamp with its defaults', async () => {
    const host = await mount('<cf-freshness-timestamp></cf-freshness-timestamp>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['note'],
});
