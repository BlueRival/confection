import { describe, expect, it } from 'vitest';
import { drawn } from '../../../../spec-support/drawn.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './sparkline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sparkline.samples.ts';

describe('sparkline', () => {
  it('renders bx-sparkline with its defaults', async () => {
    const host = await mount('<bx-sparkline></bx-sparkline>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('the drawing of a sparkline', () => {
  it('names the drawing with its first, last, low, and high values, and says "no data" for none', async () => {
    const root = await drawn('bx-sparkline', { label: 'Spend', data: [5, null, 2, 9, 4], format: 'currency' });
    expect(root.querySelector('svg')?.getAttribute('aria-label')).toBe('Spend: from $5 to $4, low $2, high $9');
    expect((await drawn('bx-sparkline', { data: [] })).querySelector('svg')?.getAttribute('aria-label')).toBe('No data');
    expect((await drawn('bx-sparkline', { label: 'Spend', data: [null] })).querySelector('svg')?.getAttribute('aria-label')).toBe('Spend: no data');
  });

  it('draws a line that breaks at a gap, ends in a dot on the last number, and closes an area under it when asked', async () => {
    const root = await drawn('bx-sparkline', { data: [1, 3, null, 2, 4, null], area: true });
    const line = root.querySelector('.bx-sparkline__line')?.getAttribute('d') ?? '';
    expect(line.match(/M/g)).toHaveLength(2);
    expect(root.querySelector('.bx-sparkline__area')?.getAttribute('d')?.endsWith('Z')).toBe(true);
    const dot = root.querySelector('.bx-sparkline__dot');
    expect(Number(dot?.getAttribute('cx'))).toBeCloseTo(6 + (4 * (120 - 12)) / 5, 1);
    expect((await drawn('bx-sparkline', { data: [1, 2] })).querySelector('.bx-sparkline__area')).toBeNull();
  });

  it('draws no line for one number or no size, a flat line at mid height for equal values, and keeps its color from 1 to 8', async () => {
    expect((await drawn('bx-sparkline', { data: [null, 7, null] })).querySelector('.bx-sparkline__line')).toBeNull();
    expect((await drawn('bx-sparkline', { data: [1, 2] }, [0, 0])).querySelector('.bx-sparkline__line')).toBeNull();
    const flat = await drawn('bx-sparkline', { data: [4, 4, 4], color: 0 });
    expect(flat.querySelector('.bx-sparkline__line')?.getAttribute('d')).toBe('M6.0,15.0L60.0,15.0L114.0,15.0');
    expect(flat.querySelector('.bx-sparkline__line--s1')).not.toBeNull();
    expect((await drawn('bx-sparkline', { data: [1, 2], color: 99 })).querySelector('.bx-sparkline__line--s8')).not.toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color'],
  classes: [
    'bx-sparkline', 'bx-sparkline__area', 'bx-sparkline__area--s2', 'bx-sparkline__area--s3', 'bx-sparkline__area--s4', 'bx-sparkline__area--s5',
    'bx-sparkline__area--s6', 'bx-sparkline__area--s7', 'bx-sparkline__area--s8', 'bx-sparkline__dot', 'bx-sparkline__dot--s2',
    'bx-sparkline__dot--s3', 'bx-sparkline__dot--s4', 'bx-sparkline__dot--s5', 'bx-sparkline__dot--s6', 'bx-sparkline__dot--s7',
    'bx-sparkline__dot--s8', 'bx-sparkline__line', 'bx-sparkline__line--s2', 'bx-sparkline__line--s3', 'bx-sparkline__line--s4',
    'bx-sparkline__line--s5', 'bx-sparkline__line--s6', 'bx-sparkline__line--s7', 'bx-sparkline__line--s8', 'bx-sparkline__ring',
  ],
});
