import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './form-field.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './form-field.samples.ts';

describe('form-field', () => {
  it('renders bx-form-field with its defaults', async () => {
    const host = await mount('<bx-form-field></bx-form-field>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples);
