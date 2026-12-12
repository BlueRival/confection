import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './heatmap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';
import { samples } from './heatmap.samples.ts';

describe('heatmap', () => {
  it('renders bx-heatmap with its defaults', async () => {
    const host = await mount('<bx-heatmap></bx-heatmap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples, { atEnd: 'stays' });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'scale', 'size'],
  classes: [
    'bx-heatmap', 'bx-heatmap__cell--active',
  ],
});
