import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './text-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './text-input.samples.ts';

describe('text-input', () => {
  it('renders bx-text-input with its defaults', async () => {
    const host = await mount('<bx-text-input></bx-text-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'size', 'value'],
  classes: ['bx-text-input--width-20', 'bx-text-input--width-5'],
});
