import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './spinner.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './spinner.samples.ts';

describe('spinner', () => {
  it('renders bx-spinner with its defaults', async () => {
    const host = await mount('<bx-spinner></bx-spinner>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size'],
});
