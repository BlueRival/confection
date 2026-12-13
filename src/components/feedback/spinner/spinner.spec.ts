import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './spinner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './spinner.samples.ts';

describe('spinner', () => {
  it('renders cf-spinner with its defaults', async () => {
    const host = await mount('<cf-spinner></cf-spinner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
