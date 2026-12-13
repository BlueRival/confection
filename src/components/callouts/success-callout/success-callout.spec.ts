import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './success-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './success-callout.samples.ts';

describe('success-callout', () => {
  it('renders bx-success-callout with its defaults', async () => {
    const host = await mount('<bx-success-callout></bx-success-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
