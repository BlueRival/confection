import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './password-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './password-input.samples.ts';

describe('password-input', () => {
  it('renders bx-password-input with its defaults', async () => {
    const host = await mount('<bx-password-input></bx-password-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['optional', 'value'],
});
