import { describe, expect, it } from 'vitest';
import { mount } from '../../../../spec-support/mount.ts';
import './heatmap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './heatmap.samples.ts';

describe('heatmap', () => {
  it('renders bx-heatmap with its defaults', async () => {
    const host = await mount('<bx-heatmap></bx-heatmap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  settings: ['emptyHeading', 'emptyText', 'scale', 'size'],
  classes: [
    'bx-heatmap', 'bx-heatmap__cell--active', 'bx-heatmap__cell--empty', 'bx-heatmap__none', 'bx-heatmap__value', 'bx-heatmap__value--high',
    'bx-heatmap__value--mid',
  ],
});
