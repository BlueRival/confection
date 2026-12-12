import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './primary-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './primary-navigation.samples.ts';

describe('primary-navigation', () => {
  it('renders bx-primary-navigation with its defaults', async () => {
    const host = await mount('<bx-primary-navigation></bx-primary-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['variant'],
  classes: ['bx-primary-navigation--on-brand'],
});
