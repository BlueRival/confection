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
import { point, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './pyramid-chart.samples.ts';

const TAG = 'cf-pyramid-chart';
const levels = (...values: SettingValue[]): Record<string, SettingValue>[] => values.map((value, i) => ({ label: `Level ${i + 1}`, value }));

interface Level {
  readonly top: number;
  readonly bottom: number;
  readonly narrow: number;
  readonly wide: number;
  readonly area: number;
}
// The path of a level names its corners in order: upper left, upper right, lower right, lower left.
const levelsOf = (root: ParentNode): Level[] =>
  [...root.querySelectorAll('.cf-pyramid-chart__level')].map((path) => {
    const [x0 = 0, top = 0, x1 = 0, , x2 = 0, bottom = 0, x3 = 0] = (path.getAttribute('d') ?? '').match(/[\d.]+/g)?.map(Number) ?? [];
    const [narrow, wide] = [x1 - x0, x2 - x3];
    return { top, bottom, narrow, wide, area: ((narrow + wide) / 2) * (bottom - top) };
  });
const rowsOf = (root: ParentNode): number[] => [...root.querySelectorAll('.cf-chart-axis__category')].map((text) => Number(text.getAttribute('y')));

const slope = (level: Level | undefined): number => ((level?.wide ?? 0) - (level?.narrow ?? 0)) / ((level?.bottom ?? 0) - (level?.top ?? 0));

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

  it('gives each level an area that follows its value', async () => {
    const [a, b, c] = levelsOf(await drawn(TAG, { data: levels(100, 100, 200), size: 'lg' }, [900, 360]));
    // The space between two levels takes a little of the area, so the areas are close and not equal.
    expect((b?.area ?? 0) / (a?.area ?? 1)).toBeCloseTo(1, 1);
    expect((c?.area ?? 0) / (a?.area ?? 1)).toBeGreaterThan(1.95);
    expect((c?.area ?? 0) / (a?.area ?? 1)).toBeLessThan(2.1);
  });

  it('draws one straight-sided triangle from a point at the top, with a space between the levels', async () => {
    const [a, b] = levelsOf(await drawn(TAG, { data: levels(100, 300) }, [900, 280]));
    expect(a?.narrow).toBe(0);
    expect((b?.top ?? 0) - (a?.bottom ?? 0)).toBeCloseTo(2, 3);
    expect(slope(a)).toBeCloseTo(slope(b), 3);
  });

  it('places the values beside the base of the pyramid, also in a wide container', async () => {
    const root = await drawn(TAG, { data: levels(100, 300) }, [1400, 280]);
    const corner = Math.max(
      ...[...root.querySelectorAll('.cf-pyramid-chart__level')].flatMap((path) =>
        [...(path.getAttribute('d') ?? '').matchAll(/L([\d.]+),/g)].map(([, x]) => Number(x)),
      ),
    );
    expect(Number(root.querySelector('.cf-chart-axis__value')?.getAttribute('x')) - corner).toBeCloseTo(12, 3);
  });

  it('stands in the middle of a wide container, with its names and values', async () => {
    const root = await drawn(TAG, { data: levels(100, 300) }, [1400, 280]);
    const shift = Number(
      root
        .querySelector('[part="plot"] g[transform]')
        ?.getAttribute('transform')
        ?.match(/translate\(([\d.]+)/)?.[1],
    );
    const value = root.querySelector('.cf-chart-axis__value');
    const textEnd = Number(value?.getAttribute('x')) + shift + 30;
    expect(shift).toBeGreaterThan(300);
    expect(Math.abs(shift - (1400 - textEnd))).toBeLessThan(12);
  });

  it('keeps the texts of thin levels apart and inside the drawing', async () => {
    const root = await drawn(TAG, { data: levels(1, 1, 5000, 1, 1, 1), size: 'sm' }, [600, 200]);
    const rows = rowsOf(root);
    const height = Number(root.querySelector('.cf-chart-axis__svg')?.getAttribute('height'));
    expect(rows).toHaveLength(6);
    rows.slice(1).forEach((y, i) => expect(y - (rows[i] ?? 0)).toBeGreaterThanOrEqual(39.99));
    expect(rows[0]).toBeGreaterThanOrEqual(20);
    expect(rows.at(-1)).toBeLessThanOrEqual(height - 20);
  });

  it('draws a very small level so that it can be seen', async () => {
    const [, small] = levelsOf(await drawn(TAG, { data: levels(1000000, 1, 10) }, [600, 280]));
    expect((small?.bottom ?? 0) - (small?.top ?? 0)).toBeGreaterThanOrEqual(0.999);
  });

  it('leaves out the shape of a level with no value, zero, or a value below zero', async () => {
    const root = await drawn(TAG, { data: levels('many', 50, 0, -10, 50) }, [600, 280]);
    expect(levelsOf(root)).toHaveLength(2);
    expect(textsOf(root.host, '.cf-chart-axis__value')).toEqual(['No data', '50', '0', '-10', '50']);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual(['50%', '0%', '50%']);
  });

  it('draws no shapes and no share when every value is zero', async () => {
    const root = await drawn(TAG, { data: levels(0, 0) }, [600, 280]);
    expect(levelsOf(root)).toEqual([]);
    expect(textsOf(root.host, '.cf-chart-axis__tick')).toEqual([]);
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

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-pyramid-chart__level--active', ...[3, 5, 6, 7, 8].map((n) => `cf-pyramid-chart__level--s${n}`)],
});
