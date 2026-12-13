import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './link.samples.ts';

describe('link', () => {
  it('renders cf-link with its defaults', async () => {
    const host = await mount('<cf-link></cf-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
});
