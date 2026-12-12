import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './error-callout.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-callout.samples.ts';

describe('error-callout', () => {
  it('renders bx-error-callout with its defaults', async () => {
    const host = await mount('<bx-error-callout></bx-error-callout>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
