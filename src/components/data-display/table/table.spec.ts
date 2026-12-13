import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './table.samples.ts';

describe('table', () => {
  it('renders cf-table with its defaults', async () => {
    const host = await mount('<cf-table></cf-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skeleton'],
  settings: ['skeletonRows', 'subtotal'],
});
