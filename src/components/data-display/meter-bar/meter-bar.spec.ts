import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './meter-bar.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './meter-bar.samples.ts';

describe('meter-bar', () => {
  it('renders bx-meter-bar with its defaults', async () => {
    const host = await mount('<bx-meter-bar></bx-meter-bar>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['size', 'state', 'status'],
});
