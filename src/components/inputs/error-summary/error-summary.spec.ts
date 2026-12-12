import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './error-summary.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './error-summary.samples.ts';

describe('error-summary', () => {
  it('renders bx-error-summary with its defaults', async () => {
    const host = await mount('<bx-error-summary></bx-error-summary>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
