import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './switch.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './switch.samples.ts';

describe('switch', () => {
  it('renders bx-switch with its defaults', async () => {
    const host = await mount('<bx-switch></bx-switch>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['checked', 'name', 'optional', 'required', 'value'],
});
