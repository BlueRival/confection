import { describe, expect, it } from 'vitest';
import './radial-bar-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { point, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './radial-bar-chart.samples.ts';

const TAG = 'cf-radial-bar-chart';
const parts = (...values: SettingValue[]): Record<string, SettingValue>[] => values.map((value, i) => ({ label: `P${i + 1}`, value }));
const numberOf = (element: Element | null | undefined, name: string): number => Number(element?.getAttribute(name));

interface Bar {
  readonly width: number;
  readonly length: number;
  readonly foot: number;
  readonly turn: number;
}
// A bar is drawn straight up and then turned: M left,foot V ... H right V foot Z, with a corner at its end.
const barsOf = (root: ParentNode): Bar[] =>
  [...root.querySelectorAll('.cf-radial-bar-chart__bar')].map((path) => {
    const [left = 0, foot = 0, , , end = 0, , , , right = 0] = (path.getAttribute('d') ?? '').match(/[\d.]+/g)?.map(Number) ?? [];
    return { width: right - left, length: foot - end, foot, turn: Number(/rotate\(([\d.]+)/.exec(path.getAttribute('transform') ?? '')?.[1]) };
  });
const ringsOf = (root: ParentNode): number[] => [...root.querySelectorAll('.cf-chart-circle__ring')].map((ring) => numberOf(ring, 'r'));

describe('radial-bar-chart', () => {
  checkReading(samples);

  it('reads each category, and tells the page once for each move', async () => {
    const host = await mountElement(TAG, { data: parts(10, null), unit: 'calls' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['P1: 10 calls', 'P2: No data']);
    Reflect.set(host, 'color', 2);
    await rendered();
    expect(told).toEqual([
      { index: 0, label: 'P1', value: 10 },
      { index: 1, label: 'P2', value: null },
    ]);
  });

  it('gives each bar a length that follows its value, from the inner circle to the rings of the axis', async () => {
    const root = await drawn(TAG, { data: parts(30, 15, 60, 45) }, [600, 360]);
    const [a, b, c, d] = barsOf(root);
    const [zero = 0] = ringsOf(root);
    const outer = Math.max(...ringsOf(root));
    expect((a?.length ?? 0) / (b?.length ?? 1)).toBeCloseTo(2, 3);
    expect((d?.length ?? 0) / (b?.length ?? 1)).toBeCloseTo(3, 3);
    expect(c?.length).toBeCloseTo(outer - zero, 3);
    expect(a?.foot).toBeCloseTo(180 - zero, 3);
  });

  it('starts at the top and goes clockwise in equal steps', async () => {
    expect(barsOf(await drawn(TAG, { data: parts(1, 2, 3, 4) }, [600, 360])).map(({ turn }) => turn)).toEqual([0, 90, 180, 270]);
  });

  it('keeps the bars apart at the inner circle, where they are closest', async () => {
    const root = await drawn(TAG, { data: parts(...Array.from({ length: 24 }, () => 5)) }, [600, 360]);
    const [zero = 0] = ringsOf(root);
    const between = 2 * zero * Math.sin(Math.PI / 24);
    expect(between - (barsOf(root)[0]?.width ?? 0)).toBeCloseTo(2, 3);
  });

  it('leaves out the bar of a category with no value, zero, or a value below zero, and keeps its place', async () => {
    const root = await drawn(TAG, { data: parts(null, 0, -5, 8) }, [600, 360]);
    expect(barsOf(root).map(({ turn }) => turn)).toEqual([270]);
    expect(textsOf(root.host, '.cf-chart-axis__category')).toEqual(['P1', 'P2', 'P3', 'P4']);
    expect(textsOf(root.host, 'td')).toEqual(['No data', '0', '-5', '8']);
  });

  it.each([
    [280, 'Wednesday'],
    [900, 'Wednesday'],
    [280, 'A very long name of a category'],
  ])('keeps every label inside a drawing %i px wide, with the name %s', async (width, name) => {
    const root = await drawn(TAG, { data: parts(1, 2, 3, 4, 5, 6, 7).map((row) => ({ ...row, label: name })), size: 'sm' }, [width, 280]);
    const labels = [...root.querySelectorAll('.cf-chart-axis__category')];
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      const room = (label.textContent ?? '').length * 13 * 0.6;
      const start = numberOf(label, 'x') - present({ start: 0, middle: room / 2, end: room }[label.getAttribute('text-anchor') ?? 'start']);
      expect(start).toBeGreaterThanOrEqual(0);
      expect(start + room).toBeLessThanOrEqual(width);
      expect(numberOf(label, 'y')).toBeGreaterThanOrEqual(10);
      expect(numberOf(label, 'y')).toBeLessThanOrEqual(277);
    }
  });

  it('thins many labels evenly around the circle', async () => {
    const data = Array.from({ length: 24 }, (_, i) => ({ label: `${String(i).padStart(2, '0')}:00`, value: i }));
    const root = await drawn(TAG, { data, size: 'sm' }, [300, 280]);
    const shown = textsOf(root.host, '.cf-chart-axis__category').map((text) => Number.parseInt(text, 10));
    const step = (shown[1] ?? 0) - (shown[0] ?? 0);
    expect(step).toBeGreaterThan(1);
    expect(shown).toEqual(Array.from({ length: 24 / step }, (_, i) => i * step));
  });

  it('reads the category in the direction of the pointer, and outlines its bar', async () => {
    const root = await drawn(TAG, { data: parts(1, 2, 3, 4) }, [600, 360]);
    const area = root.querySelector('.cf-chart-axis__hit');
    const read: string[] = [];
    for (const [clientX, clientY] of [
      [300, 10],
      [590, 180],
      [300, 350],
      [10, 180],
      [290, 10],
    ]) {
      if (area) {
        await point(area, 'pointermove', { clientX, clientY });
      }
      read.push(textsOf(root.host, '[part="tooltip"] .cf-chart-tooltip__label').join(''));
    }
    expect(read).toEqual(['P1', 'P2', 'P3', 'P4', 'P1']);
    expect(root.querySelector('.cf-radial-bar-chart__bar--active')?.getAttribute('transform')).toContain('rotate(0 ');
  });

  it('lists every value in the table, under the names the page gives', async () => {
    const host = await mountElement(TAG, { data: parts(25, 75), categoryLabel: 'Month', valueLabel: 'Bookings' });
    expect(textsOf(host, 'th, td')).toEqual(['Month', 'Bookings', 'P1', '25', 'P2', '75']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: ['cf-radial-bar-chart__bar--active', ...[3, 5, 6, 7, 8].map((n) => `cf-radial-bar-chart__bar--s${n}`)],
});
