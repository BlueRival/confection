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

const levels = (root: ParentNode, name: string): number[] =>
  [...root.querySelectorAll(`.cf-sparkline__${name}`)].map((line) => Number(line.getAttribute('y1')));

const dotHeight = (root: ParentNode): number => Number(root.querySelector('.cf-sparkline__dot')?.getAttribute('cy'));

const name = async (data: (number | null)[]): Promise<string | null | undefined> =>
  (await drawn('cf-sparkline', { label: 'Backups', format: 'percent', data, target: 98 })).querySelector('svg')?.getAttribute('aria-label');

describe('a sparkline on a fixed scale', () => {
  it('draws a line at min and at max, and the target at its place between them', async () => {
    const root = await drawn('cf-sparkline', { data: [10, 50, 90], min: 0, max: 100, target: 75 }, [120, 40]);
    const [bottom = 0, top = 0] = levels(root, 'scale');
    expect(bottom).toBeGreaterThan(top);
    expect((bottom - (levels(root, 'target')[0] ?? 0)) / (bottom - top)).toBeCloseTo(0.75, 1);
    expect(levels(await drawn('cf-sparkline', { data: [1, 2] }), 'scale')).toEqual([]);
  });

  it('draws a value past a fixed end at that end, and makes room for a target when the ends are free', async () => {
    const past = await drawn('cf-sparkline', { data: [10, 140], min: 0, max: 100 }, [120, 40]);
    expect(dotHeight(past)).toBe(6);
    const free = await drawn('cf-sparkline', { data: [1, 2], target: 4 }, [120, 40]);
    expect(levels(free, 'target')).toEqual([6.5]);
    expect(dotHeight(free)).toBeGreaterThan(6);
  });

  it('says the target after the values, and says only "no data" without values', async () => {
    expect(await name([90, 95, 99])).toBe('Backups: from 90% to 99%, low 90%, high 99%, target 98%');
    expect(await name([null])).toBe('Backups: no data');
  });
});

checkContract(import.meta.dirname, samples, {
  settings: ['area', 'color', 'max', 'min', 'size'],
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
    'cf-sparkline--lg',
    'cf-sparkline__scale',
    'cf-sparkline__target',
  ],
});
