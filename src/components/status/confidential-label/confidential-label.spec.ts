import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './confidential-label.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './confidential-label.samples.ts';

describe('confidential-label', () => {
  it('renders cf-confidential-label with its defaults', async () => {
    const host = await mount('<cf-confidential-label></cf-confidential-label>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
