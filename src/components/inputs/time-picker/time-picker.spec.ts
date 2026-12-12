import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './time-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './time-picker.samples.ts';

describe('time-picker', () => {
  it('renders bx-time-picker with its defaults', async () => {
    const host = await mount('<bx-time-picker></bx-time-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['debounce', 'filterErrorText', 'loadingText', 'name', 'noResultsText', 'optional', 'step', 'valueLabel'],
});
