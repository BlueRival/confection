import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './block-quote.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './block-quote.samples.ts';

describe('block-quote', () => {
  it('renders cf-block-quote with its defaults', async () => {
    const host = await mount('<cf-block-quote></cf-block-quote>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
