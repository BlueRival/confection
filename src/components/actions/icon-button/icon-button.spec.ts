import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './icon-button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './icon-button.samples.ts';

describe('icon-button', () => {
  it('renders bx-icon-button with its defaults', async () => {
    const host = await mount('<bx-icon-button></bx-icon-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['button', 'icon'],
  settings: ['pressed', 'target'],
  classes: ['bx-icon-button__icon--lg'],
});
