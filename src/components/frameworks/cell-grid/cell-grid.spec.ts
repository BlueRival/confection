import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './cell-grid-cell.tsx';
import './cell-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './cell-grid.samples.ts';

const sheet = fs.readFileSync(path.join(import.meta.dirname, 'cell-grid.css'), 'utf8');
const rule = (selector: string): string => sheet.split(`${selector} {`)[1]?.split('}')[0] ?? '';

describe('cell-grid', () => {
  it('renders cf-cell-grid with its defaults', async () => {
    const host = await mount('<cf-cell-grid></cf-cell-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  // A locked grid dims its cells and its labels. The notice over it is a message to read, so it keeps its full strength.
  it('dims the cells and the labels of a locked grid, and not the notice over it', () => {
    expect(rule('.cf-cell-grid[aria-disabled="true"]')).not.toContain('opacity');
    expect(rule('.cf-cell-grid[aria-disabled="true"] :is(.cf-cell-grid__row, .cf-cell-grid__column, .cf-cell-grid__labels)')).toContain('opacity: var(--cf-opacity-disabled);');
  });

  it('shows the notice of a locked grid in the layer over the plot', async () => {
    const host = await mount('<cf-cell-grid rows="2" columns="2" locked scrim="Paused until 6:00 p.m. UTC"></cf-cell-grid>');
    const notice = host.shadowRoot?.querySelector('.cf-cell-grid__plot > .cf-cell-grid__overlay--scrim');
    expect(notice?.textContent).toBe('Paused until 6:00 p.m. UTC');
    expect(notice?.closest('.cf-cell-grid__row, .cf-cell-grid__column, .cf-cell-grid__labels')).toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['', 'overlay'],
  settings: ['cellName', 'columnName', 'label'],
  classes: ['cf-cell-grid__overlay--aligned'],
});
