import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './date-range-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './date-range-picker.samples.ts';

describe('date-range-picker', () => {
  it('renders bx-date-range-picker with its defaults', async () => {
    const host = await mount('<bx-date-range-picker></bx-date-range-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['legend'],
  settings: ['endName', 'max', 'maxDays', 'maxMessage', 'min', 'name', 'startName', 'timeZone', 'today', 'value'],
});
