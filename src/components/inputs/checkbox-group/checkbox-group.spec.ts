import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './checkbox-group.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './checkbox-group.samples.ts';

describe('checkbox-group', () => {
  it('renders bx-checkbox-group with its defaults', async () => {
    const host = await mount('<bx-checkbox-group></bx-checkbox-group>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['name', 'optional', 'required', 'selectAllLabel'],
});
