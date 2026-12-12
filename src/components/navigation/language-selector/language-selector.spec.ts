import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './language-selector.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './language-selector.samples.ts';

describe('language-selector', () => {
  it('renders bx-language-selector with its defaults', async () => {
    const host = await mount('<bx-language-selector></bx-language-selector>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['storageKey', 'value'],
});
