import { describe, expect, it } from 'vitest';
import { drawn } from '../../../../spec-support/drawn.ts';
import { mount } from '../../../../spec-support/mount.ts';
import './sparkline.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { samples } from './sparkline.samples.ts';

describe('sparkline', () => {
  it('renders cf-sparkline with its defaults', async () => {
    const host = await mount('<cf-sparkline></cf-sparkline>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });
});

describe('the drawing of a sparkline', () => {
  it('names the drawing with its first, last, low, and high values, and says "no data" for none', async () => {
    const root = await drawn('cf-sparkline', { label: 'Spend', data: [5, null, 2, 9, 4], format: 'currency' });
    expect(root.querySelector('svg')?.getAttribute('aria-label')).toBe('Spend: from $5 to $4, low $2, high $9');
    expect((await drawn('cf-sparkline', { data: [] })).querySelector('svg')?.getAttribute('aria-label')).toBe('No data');
    expect((await drawn('cf-sparkline', { label: 'Spend', data: [null] })).querySelector('svg')?.getAttribute('aria-label')).toBe('Spend: no data');
  });

  it('draws a line that breaks at a gap, ends in a dot on the last number, and closes an area under it when asked', async () => {
    const root = await drawn('cf-sparkline', { data: [1, 3, null, 2, 4, null], area: true });
    const line = root.querySelector('.cf-sparkline__line')?.getAttribute('d') ?? '';
    expect(line.match(/M/g)).toHaveLength(2);
    expect(root.querySelector('.cf-sparkline__area')?.getAttribute('d')?.endsWith('Z')).toBe(true);
    const dot = root.querySelector('.cf-sparkline__dot');
    expect(Number(dot?.getAttribute('cx'))).toBeCloseTo(6 + (4 * (120 - 12)) / 5, 1);
    expect((await drawn('cf-sparkline', { data: [1, 2] })).querySelector('.cf-sparkline__area')).toBeNull();
  });

  it('draws no line for one number or no size, a flat line at mid height for equal values, and keeps its color from 1 to 8', async () => {
    expect((await drawn('cf-sparkline', { data: [null, 7, null] })).querySelector('.cf-sparkline__line')).toBeNull();
    expect((await drawn('cf-sparkline', { data: [1, 2] }, [0, 0])).querySelector('.cf-sparkline__line')).toBeNull();
    const flat = await drawn('cf-sparkline', { data: [4, 4, 4], color: 0 });
    expect(flat.querySelector('.cf-sparkline__line')?.getAttribute('d')).toBe('M6.0,15.0L60.0,15.0L114.0,15.0');
    expect(flat.querySelector('.cf-sparkline__line--s1')).not.toBeNull();
    expect((await drawn('cf-sparkline', { data: [1, 2], color: 99 })).querySelector('.cf-sparkline__line--s8')).not.toBeNull();
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color'],
  classes: [
    'cf-sparkline',
    'cf-sparkline__area',
    'cf-sparkline__area--s2',
    'cf-sparkline__area--s3',
    'cf-sparkline__area--s4',
    'cf-sparkline__area--s5',
    'cf-sparkline__area--s6',
    'cf-sparkline__area--s7',
    'cf-sparkline__area--s8',
    'cf-sparkline__dot',
    'cf-sparkline__dot--s2',
    'cf-sparkline__dot--s3',
    'cf-sparkline__dot--s4',
    'cf-sparkline__dot--s5',
    'cf-sparkline__dot--s6',
    'cf-sparkline__dot--s7',
    'cf-sparkline__dot--s8',
    'cf-sparkline__line',
    'cf-sparkline__line--s2',
    'cf-sparkline__line--s3',
    'cf-sparkline__line--s4',
    'cf-sparkline__line--s5',
    'cf-sparkline__line--s6',
    'cf-sparkline__line--s7',
    'cf-sparkline__line--s8',
    'cf-sparkline__ring',
  ],
});
