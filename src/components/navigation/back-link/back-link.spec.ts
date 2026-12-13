import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './back-link.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './back-link.samples.ts';

describe('back-link', () => {
  it('renders cf-back-link with its defaults', async () => {
    const host = await mount('<cf-back-link></cf-back-link>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
