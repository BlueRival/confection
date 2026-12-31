import { describe, expect, it } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import './table.tsx';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, textsOf } from '../../../../spec-support/user.ts';
import { splitterOf } from '../../../shared/sheet-parts.ts';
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

  it('fills the cells that have a tone, with an icon and a word that is still read when the icon stands alone', async () => {
    const settings = {
      columns: [{ label: 'Control' }, { label: 'Shop' }, { label: 'Archive' }, { label: 'Note' }],
      rows: [['Backups', { text: 'Met', tone: 'success', icon: 'check', iconOnly: true }, { text: 'Not met', tone: 'error' }, 'Checked in May']],
    };
    const host = await mountElement('cf-table', { ...settings, fillCells: true });
    const cells = allInside(host, 'td');
    expect(cells.map((cell) => cell.getAttribute('data-fill'))).toEqual(['success', 'error', null]);
    expect(cells.map((cell) => cell.textContent)).toEqual(['Met', 'Not met', 'Checked in May']);
    expect(allInside(host, 'td svg').map((icon) => icon.getAttribute('data-icon'))).toEqual(['check']);
    expect(textsOf(host, '.cf-table__state-word--hidden')).toEqual(['Met']);
    const plain = await mountElement('cf-table', settings);
    expect(allInside(plain, 'cf-tag')).toHaveLength(2);
    expect(allInside(plain, '[data-fill]')).toHaveLength(0);
  });

  it('leaves room and shows its header row again before a row that starts a sheet of paper', async () => {
    const host = await mountElement('cf-table', {
      columns: [{ label: 'City' }, { label: 'Desks' }],
      rows: [
        ['Denver', 1],
        ['Austin', 2],
        ['Boston', 3],
      ],
    });
    const splitter = splitterOf(host);
    expect(splitter?.pieces().list).toHaveLength(3);
    splitter?.breakBefore([{ piece: 2, rest: 40 }]);
    await rendered();
    expect(textsOf(host, 'tbody tr')).toEqual(['Denver1', 'Austin2', '', '', 'CityDesks', 'Boston3']);
    expect(allInside(host, 'tbody').map((group) => [group.getAttribute('aria-hidden'), group.children.length])).toEqual([
      [null, 2],
      ['true', 3],
      [null, 1],
    ]);
    // The stripes go on over the sheets: the second row of the whole table, and not the first of the next sheet.
    expect(textsOf(host, '.cf-table__row--even')).toEqual(['Austin2']);
    expect(splitter?.pieces().list).toHaveLength(3);
    splitter?.breakBefore([]);
    await rendered();
    expect(textsOf(host, 'tbody tr')).toEqual(['Denver1', 'Austin2', 'Boston3']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['skeleton'],
  settings: ['skeletonRows'],
  // For a table that is written in HTML.
  classes: [
    'cf-numeric-cell--total',
    // For filled cells, which the test above and the example "Status matrix" draw.
    'cf-table__state-icon',
    'cf-table__state-word--hidden',
    // For a table in a document canvas, which the test above and library-tests/document-canvas.test.ts draw.
    'cf-table--on-sheets',
    'cf-table__row--ends-sheet',
    'cf-table__row--starts-sheet',
    'cf-table__space',
    'cf-table__space--between',
    'cf-table__space--rest',
    'cf-table__wrapper--on-sheets',
  ],
});
