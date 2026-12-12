import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './number-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './number-input.samples.ts';

describe('number-input', () => {
  it('renders bx-number-input with its defaults', async () => {
    const host = await mount('<bx-number-input></bx-number-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['max', 'min', 'optional', 'size', 'value'],
});
