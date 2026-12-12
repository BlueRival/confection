import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './fieldset.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './fieldset.samples.ts';

describe('fieldset', () => {
  it('renders bx-fieldset with its defaults', async () => {
    const host = await mount('<bx-fieldset></bx-fieldset>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['headingLevel', 'size'],
});
