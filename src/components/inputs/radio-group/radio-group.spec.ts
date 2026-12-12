import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './radio-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './radio-group.samples.ts';

describe('radio-group', () => {
  it('renders bx-radio-group with its defaults', async () => {
    const host = await mount('<bx-radio-group></bx-radio-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['name', 'optional', 'value'],
});
