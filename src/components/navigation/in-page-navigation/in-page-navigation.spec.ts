import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './in-page-navigation.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './in-page-navigation.samples.ts';

describe('in-page-navigation', () => {
  it('renders bx-in-page-navigation with its defaults', async () => {
    const host = await mount('<bx-in-page-navigation></bx-in-page-navigation>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['sticky'],
  classes: ['bx-in-page-navigation--sticky', 'bx-in-page-navigation__aside', 'bx-in-page-navigation__content', 'bx-in-page-navigation__layout'],
});
