import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './selectable-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './selectable-table.samples.ts';

describe('selectable-table', () => {
  it('renders cf-selectable-table with its defaults', async () => {
    const host = await mount('<cf-selectable-table></cf-selectable-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, { slots: ['detail-<id>'] });
