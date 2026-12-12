import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './date-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-picker.samples.ts';

describe('date-picker', () => {
  it('renders bx-date-picker with its defaults', async () => {
    const host = await mount('<bx-date-picker></bx-date-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['min', 'timeZone', 'today'],
  classes: ['bx-date-picker--above', 'bx-date-picker--end'],
});
