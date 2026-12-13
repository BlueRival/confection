import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './progress-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './progress-bar.samples.ts';

describe('progress-bar', () => {
  it('renders cf-progress-bar with its defaults', async () => {
    const host = await mount('<cf-progress-bar></cf-progress-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
