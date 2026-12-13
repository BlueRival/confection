import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './success-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './success-callout.samples.ts';

describe('success-callout', () => {
  it('renders cf-success-callout with its defaults', async () => {
    const host = await mount('<cf-success-callout></cf-success-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
