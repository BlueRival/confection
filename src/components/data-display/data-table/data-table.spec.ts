import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './data-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './data-table.samples.ts';

describe('data-table', () => {
  it('renders bx-data-table with its defaults', async () => {
    const host = await mount('<bx-data-table></bx-data-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  classes: [
    'bx-data-table__cell--end', 'bx-data-table__frame--more-end', 'bx-data-table__frame--more-start', 'bx-data-table__skeleton',
    'bx-data-table__skeleton--box',
  ],
});
