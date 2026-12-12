import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './select.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './select.samples.ts';

describe('select', () => {
  it('renders bx-select with its defaults', async () => {
    const host = await mount('<bx-select></bx-select>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['autocomplete', 'name', 'optional', 'size'],
  classes: ['bx-select__item--active', 'bx-select__option'],
});
