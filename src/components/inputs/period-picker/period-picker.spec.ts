import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './period-picker.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './period-picker.samples.ts';

describe('period-picker', () => {
  it('renders bx-period-picker with its defaults', async () => {
    const host = await mount('<bx-period-picker></bx-period-picker>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['name', 'required', 'timeZone', 'value'],
});
