import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './progress-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './progress-bar.samples.ts';

describe('progress-bar', () => {
  it('renders bx-progress-bar with its defaults', async () => {
    const host = await mount('<bx-progress-bar></bx-progress-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size', 'variant'],
});
