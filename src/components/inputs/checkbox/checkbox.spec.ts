import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './checkbox.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './checkbox.samples.ts';

describe('checkbox', () => {
  it('renders bx-checkbox with its defaults', async () => {
    const host = await mount('<bx-checkbox></bx-checkbox>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'indeterminate', 'name', 'value'],
});
