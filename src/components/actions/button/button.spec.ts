import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './button.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './button.samples.ts';

describe('button', () => {
  it('renders bx-button with its defaults', async () => {
    const host = await mount('<bx-button></bx-button>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'target', 'type', 'value'],
  classes: ['bx-button--icon-only'],
});
