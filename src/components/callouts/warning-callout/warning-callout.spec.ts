import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './warning-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './warning-callout.samples.ts';

describe('warning-callout', () => {
  it('renders cf-warning-callout with its defaults', async () => {
    const host = await mount('<cf-warning-callout></cf-warning-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
