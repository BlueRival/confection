import { describe, expect, it } from 'vitest';
import './pyramid-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { inside, point, press, textsOf } from '../../../../spec-support/user.ts';
import { outlineOf, pyramidLevels } from './pyramid-chart.helpers.ts';
import { samples } from './pyramid-chart.samples.ts';
import type { Outline } from './pyramid-chart.types.ts';

const TAG = 'cf-pyramid-chart';
const levels = (...values: SettingValue[]): Record<string, SettingValue>[] => values.map((value, i) => ({ label: `Level ${i + 1}`, value }));

const SPLIT = [
  { label: 'Leads', value: 20 },
  {
    label: 'Staff',
    children: [
      { label: 'Stores', value: 60 },
      { label: 'Office', value: 20 },
    ],
  },
];
const ROOM: [number, number] = [700, 280];

// A path names its corners in order: upper left, upper right, lower right, lower left.
const outlinesOf = (root: ParentNode): Outline[] =>
  [...root.querySelectorAll('.cf-pyramid-chart__level')].map((path) => {
    const [a0 = 0, y0 = 0, b0 = 0, , b1 = 0, y1 = 0, a1 = 0] = (path.getAttribute('d') ?? '').match(/-?[\d.]+/g)?.map(Number) ?? [];
    return { y0, y1, a0, b0, a1, b1 };
  });
const shapesOf = (root: ParentNode): Element[] => [...root.querySelectorAll('.cf-pyramid-chart__level')];
const activeOf = (root: ParentNode): boolean[] => shapesOf(root).map((shape) => shape.classList.contains('cf-pyramid-chart__level--active'));
const tall = (one: Outline | undefined): number => (one ? one.y1 - one.y0 : 0);
const ALL_TEXTS = '.cf-pyramid-chart__name, .cf-pyramid-chart__value, .cf-pyramid-chart__inside';

describe('pyramid-chart', () => {
  checkReading(samples);

  it('reads each level with its share of the total, and tells the page once for each move', async () => {
    const host = await mountElement(TAG, { data: levels(10, 30, 60) });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['Level 1: 10, 10% of the total', 'Level 2: 30, 30% of the total']);
    Reflect.set(host, 'color', 2);
    await rendered();
    expect(told).toEqual([
      { index: 0, label: 'Level 1', value: 10 },
      { index: 1, label: 'Level 2', value: 30 },
    ]);
  });

  it('gives all levels the same height, in one straight-sided triangle from a point at the top', async () => {
    const [a, b, c] = outlinesOf(await drawn(TAG, { data: levels(1, 50, 900) }, ROOM));
    const slope = (one: Outline | undefined): number => (one ? (one.b1 - one.b0) / tall(one) : 0);
    expect(a?.a0).toBe(a?.b0);
    expect(tall(b)).toBeCloseTo(tall(a), 3);
    expect(tall(c)).toBeCloseTo(tall(a), 3);
    expect(slope(b)).toBeCloseTo(slope(a), 3);
    expect(slope(c)).toBeCloseTo(slope(a), 3);
  });

  it('leaves the same space between two parts as between two levels, measured across the border', () => {
    const plot = { height: 280, base: 500, step: 92, inside: true, shift: 0 };
    const between = outlineOf(plot, 2, [0, 1]).y0 - outlineOf(plot, 1, [0, 1]).y1;
    for (const count of [2, 3, 4]) {
      for (const part of Array.from({ length: count - 1 }, (_, i) => i)) {
        const [one, next] = [outlineOf(plot, 2, [part, count]), outlineOf(plot, 2, [part + 1, count])];
        const lean = (one.b1 - one.b0) / (one.y1 - one.y0);
        expect((next.a0 - one.b0) / Math.hypot(1, lean)).toBeCloseTo(between, 3);
        expect((next.a1 - one.b1) / Math.hypot(1, lean)).toBeCloseTo(between, 3);
      }
    }
  });

  it('splits a level into its parts, each with its name and amount, and gives the level their sum', async () => {
    const root = await drawn(TAG, { data: SPLIT }, ROOM);
    expect(outlinesOf(root)).toHaveLength(3);
    expect(textsOf(root.host, ALL_TEXTS)).toEqual(['Leads', '20(20%)', 'Staff', '80(80%)', 'Stores60(60%)', 'Office20(20%)']);
  });

  it('lists the parts beside the pyramid when a shape has no room for its text', async () => {
    const root = await drawn(TAG, { data: SPLIT }, [220, 280]);
    expect(textsOf(root.host, '.cf-pyramid-chart__inside')).toEqual([]);
    expect(textsOf(root.host, ALL_TEXTS)).toEqual(['Leads', '20(20%)', 'Staff', '80(80%)', 'Stores60', 'Office20']);
  });

  it('reads a split level and then each of its parts, and outlines what is read', async () => {
    const root = await drawn(TAG, { data: SPLIT }, ROOM);
    const plot = inside(root.host, '[part="plot"]');
    await press(plot, ['ArrowRight', 'ArrowRight']);
    expect(textsOf(root.host, '[part="tooltip"] span')).toEqual(['80', 'Staff', '80% of the total']);
    expect(activeOf(root)).toEqual([false, true, true]);
    await press(plot, 'ArrowRight');
    expect(textsOf(root.host, '[part="tooltip"] span')).toEqual(['60', 'Staff, Stores', '60% of the total']);
    expect(activeOf(root)).toEqual([false, true, false]);
  });

  it('gives a split level with parts and no values no value, and counts only the parts with one', () => {
    const [none, some] = pyramidLevels([
      { label: 'A', children: [{ label: 'B' }] },
      { label: 'C', children: [{ label: 'D', value: 5 }, { label: 'E' }] },
    ]);
    expect(none).toEqual({ label: 'A', value: null, share: null, parts: [{ label: 'B', value: null, share: null }] });
    expect(some).toMatchObject({ value: 5, share: 100, parts: [{ value: 5 }, { value: null, share: null }] });
  });

  it('ends the parts of the top level in points, and never crosses their edges', () => {
    const plot = { height: 280, base: 500, step: 92, inside: true, shift: 0 };
    for (const part of [0, 1, 2]) {
      const { a0, b0, a1, b1 } = outlineOf(plot, 0, [part, 3]);
      expect(b0).toBe(a0);
      expect(b1).toBeGreaterThan(a1);
    }
  });

  it('stands in the middle of a wide container, with its names and values', async () => {
    const root = await drawn(TAG, { data: levels(100, 300) }, [1400, 280]);
    const shift = Number(
      root
        .querySelector('[part="plot"] g[transform]')
        ?.getAttribute('transform')
        ?.match(/translate\(([\d.]+)/)?.[1],
    );
    const textEnd = Number(root.querySelector('.cf-pyramid-chart__name')?.getAttribute('x')) + shift + 60;
    expect(shift).toBeGreaterThan(300);
    expect(Math.abs(shift - (1400 - textEnd))).toBeLessThan(24);
  });

  it('grows taller than its size when the levels need the room', async () => {
    const root = await drawn(TAG, { data: levels(1, 1, 5000, 1, 1, 1), size: 'sm' }, [600, 200]);
    expect(Number(root.querySelector('.cf-chart-axis__svg')?.getAttribute('height'))).toBeGreaterThanOrEqual(6 * 46);
  });

  it('draws a level with no value pale, and gives a value below zero no share', async () => {
    const root = await drawn(TAG, { data: levels('many', 50, 0, -10, 50) }, ROOM);
    expect(shapesOf(root).map((shape) => shape.classList.contains('cf-pyramid-chart__level--empty'))).toEqual([true, false, false, false, false]);
    expect(textsOf(root.host, '.cf-pyramid-chart__value')).toEqual(['No data', '50(50%)', '0(0%)', '-10', '50(50%)']);
  });

  it('gives no share when every value is zero', async () => {
    const root = await drawn(TAG, { data: levels(0, 0) }, ROOM);
    expect(textsOf(root.host, '.cf-pyramid-chart__value')).toEqual(['0', '0']);
    expect(root.innerHTML).not.toMatch(/NaN|Infinity/);
  });

  it('reads the share of a level in the language of the page', async () => {
    defineLanguage('es', spanish);
    const root = await drawn(TAG, { data: levels(10, 30, 60), lang: 'es' }, [600, 280]);
    const shape = root.querySelectorAll('.cf-pyramid-chart__level')[1];
    if (shape) {
      await point(shape, 'pointerenter');
    }
    expect(textsOf(root.host, '[part="tooltip"] .cf-chart-tooltip__label')[1]).toMatch(/^30\s?% del total$/u);
  });

  it('reads the level under the pointer, and outlines it', async () => {
    const root = await drawn(TAG, { data: levels(10, 30, 60) }, [600, 280]);
    const shape = root.querySelectorAll('.cf-pyramid-chart__level')[1];
    if (shape) {
      await point(shape, 'pointerenter');
    }
    expect(textsOf(root.host, '[part="tooltip"] span')).toEqual(['30', 'Level 2', '30% of the total']);
    expect(root.querySelectorAll('.cf-pyramid-chart__level')[1]?.classList).toContain('cf-pyramid-chart__level--active');
    expect(root.querySelectorAll('.cf-pyramid-chart__level--active')).toHaveLength(1);
  });

  it('lists every value and share in the table, under the names the page gives', async () => {
    const host = await mountElement(TAG, { data: levels(25, null, 75), categoryLabel: 'Plan', valueLabel: 'Customers' });
    expect(textsOf(host, 'th, td')).toEqual([
      'Plan',
      'Customers',
      'Share of the total',
      'Level 1',
      '25',
      '25%',
      'Level 2',
      'No data',
      '',
      'Level 3',
      '75',
      '75%',
    ]);
  });
});

checkContract(import.meta.dirname, samples, { parts: ['tooltip'], classes: ['cf-pyramid-chart__level--active'] });
