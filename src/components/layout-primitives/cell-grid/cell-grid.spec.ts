import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './cell-grid-cell.tsx';
import './cell-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { allInside, inside, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './cell-grid.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cell-grid.css'), 'utf8');
const rule = (selector: string): string => sheet.split(`${selector} {`)[1]?.split('}')[0] ?? '';

const labels = (host: HTMLElement): Array<string | null> => allInside(host, '[part="cell"]').map((cell) => cell.getAttribute('aria-label'));

const cells = (byColumn: boolean): Promise<HTMLElement> =>
  mountElement(
    'cf-cell-grid',
    { rows: 2, columns: 3, byColumn },
    [
      'number="4" label="By number"',
      'row="2" column="3" label="By place"',
      'column="3" label="First row"',
      'row="3" label="Outside"',
      'number="7" label="Beyond"',
    ]
      .map((settings) => `<cf-cell-grid-cell ${settings}></cf-cell-grid-cell>`)
      .join(''),
  );

const names = async (settings: Record<string, SettingValue>): Promise<Array<string | null>> =>
  allInside(await mountElement('cf-cell-grid', { rows: 2, columns: 3, available: 'cells', ...settings }), 'button').map((cell) =>
    cell.getAttribute('aria-label'),
  );

describe('cell-grid', () => {
  it('renders cf-cell-grid with its defaults', async () => {
    const host = await mount('<cf-cell-grid></cf-cell-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A locked grid dims its cells and its labels. The notice over it is a message to read, so it keeps its full strength.
  it('dims the cells and the labels of a locked grid, and not the notice over it', () => {
    expect(rule('.cf-cell-grid[aria-disabled="true"]')).not.toContain('opacity');
    expect(rule('.cf-cell-grid[aria-disabled="true"] :is(.cf-cell-grid__row, .cf-cell-grid__column, .cf-cell-grid__labels)')).toContain(
      'opacity: var(--cf-opacity-disabled);',
    );
  });

  it('shows the notice of a locked grid in the layer over the plot', async () => {
    const host = await mount('<cf-cell-grid rows="2" columns="2" locked scrim="Paused until 6:00 p.m. UTC"></cf-cell-grid>');
    const notice = host.shadowRoot?.querySelector('.cf-cell-grid__plot > .cf-cell-grid__overlay--scrim');
    expect(notice?.textContent).toBe('Paused until 6:00 p.m. UTC');
    expect(notice?.closest('.cf-cell-grid__row, .cf-cell-grid__column, .cf-cell-grid__labels')).toBeNull();
  });

  it('numbers its cells along the rows, or down the columns, and names each button by that number', async () => {
    expect(await names({})).toEqual(['Cell 1', 'Cell 2', 'Cell 3', 'Cell 4', 'Cell 5', 'Cell 6']);
    const host = await mountElement('cf-cell-grid', { rows: 2, columns: 3, available: 'cells', byColumn: true, cellName: 'Seat' });
    expect(allInside(host, '[part="column"]').map((column) => [...column.children].map((cell) => cell.getAttribute('aria-label')))).toEqual([
      ['Seat 1', 'Seat 2'],
      ['Seat 3', 'Seat 4'],
      ['Seat 5', 'Seat 6'],
    ]);
  });

  it('puts a cell in its place by its number in either order, or by its row and column, and leaves out one outside the grid', async () => {
    expect(labels(await cells(false))).toEqual([null, null, 'First row', 'By number', null, 'By place']);
    expect(labels(await cells(true))).toEqual([null, null, null, 'By number', 'First row', 'By place']);
  });

  it('draws a cell with its marker, its name or its own content, and marks the current one', async () => {
    const host = await mountElement(
      'cf-cell-grid',
      { rows: 1, columns: 3, available: 'cells' },
      '<cf-cell-grid-cell number="1" participant="2" label="Taken by Ana" current></cf-cell-grid-cell><cf-cell-grid-cell number="2"><b>7</b></cf-cell-grid-cell>',
    );
    const [marked, filled, free] = allInside(host, '[part="cell"]');
    expect([present(marked).getAttribute('role'), present(marked).getAttribute('aria-label'), present(marked).getAttribute('aria-current')]).toEqual([
      'img',
      'Taken by Ana',
      'true',
    ]);
    expect(present(marked).querySelector('.cf-marker--participant-2')?.getAttribute('aria-hidden')).toBe('true');
    // A cell that holds something is not a button. It shows what the page put in it.
    const slotName = present(filled).querySelector('slot')?.getAttribute('name');
    expect([present(filled).localName, present(free).localName, host.querySelector('b')?.parentElement?.getAttribute('slot')]).toEqual([
      'div',
      'button',
      slotName,
    ]);
  });

  it('makes each column one button, numbers the columns, and turns all buttons off when it is locked', async () => {
    const host = await mountElement('cf-cell-grid', { rows: 2, columns: 2, available: 'columns', byColumn: true, labels: true, locked: true });
    expect(allInside(host, 'button').map((column) => [column.getAttribute('aria-label'), column.hasAttribute('disabled')])).toEqual([
      ['Column 1', true],
      ['Column 2', true],
    ]);
    expect([textsOf(host, '[part="label"]'), allInside(host, 'button button, button div').length]).toEqual([['1', '2'], 0]);
    const cellGrid = await mountElement('cf-cell-grid', { rows: 1, columns: 1, available: 'cells', locked: true });
    expect(inside(cellGrid, 'button').hasAttribute('disabled')).toBe(true);
  });

  it('is one image with a name in its small form, and shows what the page puts over it', async () => {
    const host = await mountElement('cf-cell-grid', { rows: 1, columns: 2, mini: true, label: 'Two in a row' }, '<hr slot="overlay">');
    expect([inside(host, '[part="base"]').getAttribute('role'), inside(host, '[part="base"]').getAttribute('aria-label')]).toEqual([
      'img',
      'Two in a row',
    ]);
    expect(inside(host, '[part="overlay"] slot').getAttribute('name')).toBe('overlay');
    const large = await mountElement('cf-cell-grid', { label: 'Two in a row' });
    expect([inside(large, '[part="base"]').getAttribute('role'), allInside(large, '[part="overlay"]').length]).toEqual([null, 0]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['', 'overlay'],
  settings: ['cellName', 'columnName', 'label'],
  classes: ['cf-cell-grid__overlay--aligned'],
});
