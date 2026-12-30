import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { drawChart } from '../../../../spec-support/chart-drawing.ts';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import { allInside, click, heard, inside, press, textsOf } from '../../../../spec-support/user.ts';
import { labelsOffTheirFill, seriesWithoutLabelColor } from '../../../../spec-support/series-labels.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { samples } from './treemap.samples.ts';
import { rowsAt, squarify, treemapGroups } from './treemap.helpers.ts';
import './treemap.tsx';
import '../../navigation/breadcrumb/breadcrumb.tsx';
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

  it('combine the smallest groups into one called Other after the seven largest, which opens like any other', () => {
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
    expect(other?.leaves.map((l) => l.label)).toEqual(['G7', 'G8', 'G9']);
    expect(rowsAt(data, ['', 'G9']).rows).toEqual([{ label: 'item9', value: 91 }]);
  });
});

const names = (host: HTMLElement): string[] => textsOf(host, '.cf-legend__label');
const openFirst = async (host: HTMLElement): Promise<void> => {
  await press(inside(host, '[part="plot"]'), ['Home', 'Enter']);
};

describe('a treemap of data that nests deep', () => {
  const DEEP = samples[1]?.settings ?? {};

  it('opens the group of a tile with Enter, down to the sixth level, and tells the page each time', async () => {
    const host = await mountElement('cf-treemap', DEEP);
    const opened = heard(host, 'cf-open');
    expect(names(host).slice(0, 2)).toEqual(['Projects', 'Backups']);
    const way = ['Projects', 'Harbor site', 'Media'];
    for (const _ of way) {
      await openFirst(host);
    }
    expect(opened).toEqual([{ path: way.slice(0, 1) }, { path: way.slice(0, 2) }, { path: way }]);
    expect(names(host)).toEqual(['Videos', 'Photos']);
    Object.assign(host, { path: [...way, 'Photos', '2026', 'October'] });
    await rendered();
    expect(textsOf(host, '.cf-treemap__name')).toEqual(['Pier at dawn', 'Crew', 'Cranes']);
    expect(allInside(host, '[part="hint"]')).toEqual([]);
    await openFirst(host);
    expect(opened).toHaveLength(3);
  });

  it('opens a group with a click, and the breadcrumb leads back with the focus on the chart', async () => {
    const host = await mountElement('cf-treemap', DEEP);
    const opened = heard(host, 'cf-open');
    expect(textsOf(host, '[part="hint"]')).toEqual(['Choose a part to open it.']);
    await click(allInside(host, '.cf-treemap__tile--opens').at(-1) ?? host);
    expect(opened).toEqual([{ path: [''] }]);
    expect(names(host)).toEqual(['Fonts', 'Notes']);
    const crumbs = inside(host, '[part="breadcrumb"]');
    expect(textsOf(crumbs, 'li').join(' ')).toContain('Other');
    await click(inside(crumbs, 'a[href="#level-0"]'));
    expect(names(host)).toHaveLength(8);
    expect(host.shadowRoot?.activeElement?.getAttribute('part')).toBe('plot');
  });

  it('keeps the share of a tile the same at every level: it is the share of the whole', async () => {
    const host = await mountElement('cf-treemap', DEEP);
    const first = (): string[] => textsOf(host, 'tbody tr:first-child > *');
    expect(first()).toEqual(['Harbor site, Projects', '32.2 GB', '29.9%']);
    await openFirst(host);
    expect(first()).toEqual(['Media, Harbor site', '29.5 GB', '27.4%']);
  });

  it('shows what is there when a path names a group that the data does not have', async () => {
    const host = await mountElement('cf-treemap', { ...DEEP, path: ['Projects', 'Gone'] });
    expect(names(host)).toEqual(['Harbor site', 'Route planner']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['breadcrumb', 'tooltip'],
  classes: ['cf-treemap__label--s8', 'cf-treemap__tile--active'],
});
