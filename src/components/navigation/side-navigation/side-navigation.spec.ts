import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './side-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './side-navigation.samples.ts';

describe('side-navigation', () => {
  it('renders bx-side-navigation with its defaults', async () => {
    const host = await mount('<bx-side-navigation></bx-side-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
