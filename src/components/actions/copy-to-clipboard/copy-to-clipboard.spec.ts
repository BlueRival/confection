import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './copy-to-clipboard.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './copy-to-clipboard.samples.ts';

describe('copy-to-clipboard', () => {
  it('renders bx-copy-to-clipboard with its defaults', async () => {
    const host = await mount('<bx-copy-to-clipboard></bx-copy-to-clipboard>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['duration', 'size', 'state', 'target', 'value'],
  classes: ['bx-copy-to-clipboard--lg', 'bx-copy-to-clipboard__button--failed'],
});
