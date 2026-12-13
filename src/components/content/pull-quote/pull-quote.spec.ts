import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './pull-quote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './pull-quote.samples.ts';

describe('pull-quote', () => {
  it('renders cf-pull-quote with its defaults', async () => {
    const host = await mount('<cf-pull-quote></cf-pull-quote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
