import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './period-selection.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './period-selection.samples.ts';

describe('period-selection', () => {
  it('renders bx-period-selection with its defaults', async () => {
    const host = await mount('<bx-period-selection></bx-period-selection>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['error-summary'],
  settings: ['from', 'period', 'timeZone', 'to'],
});
