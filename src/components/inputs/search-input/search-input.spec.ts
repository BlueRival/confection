import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './search-input.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './search-input.samples.ts';

describe('search-input', () => {
  it('renders bx-search-input with its defaults', async () => {
    const host = await mount('<bx-search-input></bx-search-input>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['clearLabel', 'size'],
});
