import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './menu-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './menu-button.samples.ts';

describe('menu-button', () => {
  it('renders bx-menu-button with its defaults', async () => {
    const host = await mount('<bx-menu-button></bx-menu-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: ['bx-menu-button__icon--open'],
});
