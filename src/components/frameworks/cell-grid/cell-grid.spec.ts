import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import { undefinedProperties } from '../../../../spec-support/sheets.ts';
import './cell-grid-cell.tsx';
import './cell-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './cell-grid.samples.ts';

const TAGS = ['bx-cell-grid', 'bx-cell-grid-cell'];
const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cell-grid.css'), 'utf8');
const rule = (selector: string): string => sheet.split(`${selector} {`)[1]?.split('}')[0] ?? '';

describe('cell-grid', () => {
  it('defines its tags', () => {
    expect(TAGS.filter((tag) => customElements.get(tag) === undefined)).toEqual([]);
  });

  it('renders bx-cell-grid with its defaults', async () => {
    const host = await mount('<bx-cell-grid></bx-cell-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A locked grid dims its cells and its labels. The notice over it is a message to read, so it keeps its full strength.
  it('dims the cells and the labels of a locked grid, and not the notice over it', () => {
    expect(rule('.bx-cell-grid[aria-disabled="true"]')).not.toContain('opacity');
    expect(rule('.bx-cell-grid[aria-disabled="true"] :is(.bx-cell-grid__row, .bx-cell-grid__column, .bx-cell-grid__labels)')).toContain('opacity: var(--bx-opacity-disabled);');
  });

  it('shows the notice of a locked grid in the layer over the plot', async () => {
    const host = await mount('<bx-cell-grid rows="2" columns="2" locked scrim="Paused until 6:00 p.m. UTC"></bx-cell-grid>');
    const notice = host.shadowRoot?.querySelector('.bx-cell-grid__plot > .bx-cell-grid__overlay--scrim');
    expect(notice?.textContent).toBe('Paused until 6:00 p.m. UTC');
    expect(notice?.closest('.bx-cell-grid__row, .bx-cell-grid__column, .bx-cell-grid__labels')).toBeNull();
  });

  it('reads only custom properties that exist', () => {
    expect(undefinedProperties(import.meta.dirname)).toEqual([]);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['', 'overlay'],
  settings: ['available', 'cellName', 'columnName', 'label'],
  classes: ['bx-cell-grid__overlay--aligned'],
});
