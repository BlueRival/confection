import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './matrix-grid.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './matrix-grid.samples.ts';

describe('matrix-grid', () => {
  it('renders bx-matrix-grid with its defaults', async () => {
    const host = await mount('<bx-matrix-grid></bx-matrix-grid>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays', keepsPlaces: true });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'format', 'size', 'unit'],
  classes: ['bx-matrix-grid', 'bx-matrix-grid__cell--active', 'bx-matrix-grid__shape--neutral',],
});
