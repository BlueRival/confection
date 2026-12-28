import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './table.tsx';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { textsOf } from '../../../../spec-support/user.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './table.samples.ts';

describe('table', () => {
  it('renders cf-table with its defaults', async () => {
    const host = await mount('<cf-table></cf-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('draws the text of a cell that is an object with only a text', async () => {
    const host = await mountElement('cf-table', { columns: [{ label: 'A' }, { label: 'B' }], rows: [[{ text: 'Plain' }, {}]] });
    expect(textsOf(host, 'tbody tr')).toEqual(['Plain']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skeleton'],
  settings: ['skeletonRows'],
  // For a table that is written in HTML.
  classes: ['cf-numeric-cell--total'],
});
