import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './theme-toggle.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './theme-toggle.samples.ts';

describe('theme-toggle', () => {
  it('renders bx-theme-toggle with its defaults', async () => {
    const host = await mount('<bx-theme-toggle></bx-theme-toggle>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
