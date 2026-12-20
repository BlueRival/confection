import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount } from '../../../../spec-support/mount.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { samples } from './treemap.samples.ts';
import { squarify, treemapGroups } from './treemap.helpers.ts';
import './treemap.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { checkReading } from '../../../../spec-support/chart-reading.ts';

describe('treemap', () => {
  it('renders cf-treemap with its defaults', async () => {
    const host = await mount('<cf-treemap></cf-treemap>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  checkReading(samples);
});

// A label inside a fill is small text. The palette has a label color for each series color, which reaches 4.5:1 on it.
describe('the labels inside the fills of cf-treemap', () => {
  it('name the series of their fill', async () => {
    const root = await drawChart('cf-treemap', samples[0]?.settings ?? {});
    const labels = labelsOffTheirFill(root, 'cf-treemap__label');
    expect(labels.inFills).toBeGreaterThan(0);
    expect(labels.off).toEqual([]);
  });

  it('take the label color of their series', () => {
    expect(seriesWithoutLabelColor(path.join(import.meta.dirname, 'treemap.css'), 'cf-treemap__label')).toEqual([]);
  });

  it('gives every part an empty place when all values are zero or there is no room', () => {
    const empty = { x: 5, y: 6, w: 0, h: 0 };
    expect(squarify([0, 0], { x: 5, y: 6, w: 100, h: 50 })).toEqual([empty, empty]);
    expect(squarify([1, 2], { x: 5, y: 6, w: 0, h: 50 })).toEqual([empty, empty]);
  });
});

const area = (r: { w: number; h: number }): number => r.w * r.h;

describe('the layout of the tiles of cf-treemap', () => {
  it('gives each part an area in proportion to its value, and all parts together fill the room', () => {
    const rect = { x: 0, y: 0, w: 200, h: 100 };
    const boxes = squarify([6, 6, 4, 3, 2, 1], rect);
    expect(boxes).toHaveLength(6);
    expect(boxes.reduce((sum, b) => sum + area(b), 0)).toBeCloseTo(area(rect), 6);
    expect(area(boxes[0] ?? rect) / area(boxes[5] ?? rect)).toBeCloseTo(6, 6);
    for (const b of boxes) {
      expect(b.x).toBeGreaterThanOrEqual(-1e-9);
      expect(b.y).toBeGreaterThanOrEqual(-1e-9);
      expect(b.x + b.w).toBeLessThanOrEqual(200 + 1e-9);
      expect(b.y + b.h).toBeLessThanOrEqual(100 + 1e-9);
    }
  });

  it('lays out a tall room in rows and a wide room in columns', () => {
    const wide = squarify([1, 1], { x: 0, y: 0, w: 100, h: 50 });
    const tall = squarify([1, 1], { x: 0, y: 0, w: 50, h: 100 });
    expect(wide).toEqual([
      { x: 0, y: 0, w: 50, h: 50 },
      { x: 50, y: 0, w: 50, h: 50 },
    ]);
    expect(tall).toEqual([
      { x: 0, y: 0, w: 50, h: 50 },
      { x: 0, y: 50, w: 50, h: 50 },
    ]);
  });
});

describe('the groups of cf-treemap', () => {
  it('keep the items with a value above zero, largest first, and a flat list makes each item a group', () => {
    const groups = treemapGroups(
      [
        { label: 'Small', value: 2 },
        { label: 'Big', value: 9 },
        { label: 'None', value: 0 },
      ],
      'Other',
    );
    expect(groups.map((g) => [g.label, g.total, g.slot])).toEqual([
      ['Big', 9, 1],
      ['Small', 2, 2],
    ]);
  });

  it('combine the smallest groups into one called Other after the seven largest, with the group named behind each item', () => {
    const data = Array.from({ length: 10 }, (_, n) => ({
      label: `G${n}`,
      children: [{ label: `item${n}`, value: 100 - n }],
    }));
    const groups = treemapGroups(data, 'Other');
    expect(groups).toHaveLength(8);
    expect(groups.slice(0, 7).map((g) => g.label)).toEqual(['G0', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6']);
    const other = groups[7];
    expect(other?.label).toBe('Other');
    expect(other?.slot).toBe('other');
    expect(other?.leaves.map((l) => l.label)).toEqual(['item7, G7', 'item8, G8', 'item9, G9']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-treemap__label--other', 'cf-treemap__label--s8', 'cf-treemap__tile--active'],
});
