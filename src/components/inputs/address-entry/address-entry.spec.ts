import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './address-entry.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './address-entry.samples.ts';

describe('address-entry', () => {
  it('renders bx-address-entry with its defaults', async () => {
    const host = await mount('<bx-address-entry></bx-address-entry>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['errors', 'name', 'values'],
});
