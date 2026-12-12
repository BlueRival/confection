import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './date-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-input.samples.ts';

describe('date-input', () => {
  it('renders bx-date-input with its defaults', async () => {
    const host = await mount('<bx-date-input></bx-date-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['max', 'min', 'name', 'required', 'value'],
});
