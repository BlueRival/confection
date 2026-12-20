import { describe, expect, it } from 'vitest';
import './radial-line-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, point, textsOf } from '../../../../spec-support/user.ts';
import { samples } from './radial-line-chart.samples.ts';

const TAG = 'cf-radial-line-chart';
const CENTER = [300, 180] as const;
const one = [{ key: 'a', label: 'This year' }];
const two = [...one, { key: 'b', label: 'Last year' }];
const rows = (a: SettingValue[], b: SettingValue[] = []): Record<string, SettingValue>[] =>
  a.map((value, i) => ({ label: `P${i + 1}`, values: { a: value, b: b[i] } }));
const draw = (a: SettingValue[], b?: SettingValue[]): Promise<ShadowRoot> => drawn(TAG, { data: rows(a, b), series: b ? two : one }, [600, 360]);

interface Place {
  readonly radius: number;
  readonly turn: number;
}
const placeOf = (x: number, y: number): Place => ({
  radius: Math.hypot(x - CENTER[0], y - CENTER[1]),
  turn: Math.round((Math.atan2(y - CENTER[1], x - CENTER[0]) * 180) / Math.PI + 450) % 360,
});
// The pieces of the first line of the plot, each a list of places around the center.
const piecesOf = (root: ParentNode): Place[][] =>
  (root.querySelector('[part="plot"] .cf-radial-line-chart__line')?.getAttribute('d') ?? '')
    .split('M')
    .slice(1)
    .map((piece) =>
      piece.split('L').map((pair) => {
        const [x = 0, y = 0] = pair.split(',').map(Number);
        return placeOf(x, y);
      }),
    );
const ringsOf = (root: ParentNode): number[] => [...root.querySelectorAll('.cf-chart-circle__ring')].map((ring) => Number(ring.getAttribute('r')));
const dotsOf = (root: ParentNode): Place[] =>
  [...root.querySelectorAll('.cf-radial-line-chart__dot')].map((dot) => placeOf(Number(dot.getAttribute('cx')), Number(dot.getAttribute('cy'))));

describe('radial-line-chart', () => {
  checkReading(samples);

  it('reads every line at each category, and tells the page once for each move', async () => {
    const host = await mountElement(TAG, { data: rows([10, 20], [5, null]), series: two, unit: 'MWh' });
    const { texts, told } = await readKeys(host, ['ArrowRight', 'ArrowRight']);
    expect(texts).toEqual(['P1: This year 10 MWh, Last year 5 MWh', 'P2: This year 20 MWh, Last year No data']);
    Reflect.set(host, 'size', 'lg');
    await rendered();
    expect(told).toEqual([
      { index: 0, label: 'P1', values: { a: 10, b: 5 } },
      { index: 1, label: 'P2', values: { a: 20, b: null } },
    ]);
  });

  it('draws one closed line, from the last category back to the first', async () => {
    const pieces = piecesOf(await draw([10, 20, 30, 40]));
    expect(pieces).toHaveLength(1);
    expect(pieces[0]?.[0]).toEqual(pieces[0]?.at(-1));
    expect(pieces[0]?.[0]?.turn).toBe(0);
  });

  it('follows the ring between equal values, and does not cut inside it', async () => {
    const root = await draw([20, 20, 20, 20]);
    const ring = Math.max(...ringsOf(root));
    const line = piecesOf(root).flat();
    expect(line.length).toBeGreaterThan(4 * 10);
    for (const { radius } of line) {
      expect(radius).toBeCloseTo(ring, 1);
    }
  });

  it('puts each value at a distance that follows it, between the rings', async () => {
    const root = await draw([0, 10, 20, 5]);
    const [zero = 0, outer = 0] = [Math.min(...ringsOf(root)), Math.max(...ringsOf(root))];
    const at = (turn: number): number =>
      piecesOf(root)
        .flat()
        .find((place) => place.turn === turn)?.radius ?? 0;
    expect([0, 90, 180, 270].map((turn) => (at(turn) - zero) / (outer - zero))).toEqual([0, 0.5, 1, 0.25].map((share) => expect.closeTo(share, 2)));
  });

  it('breaks the line at a missing value, and goes on after it', async () => {
    const pieces = piecesOf(await draw([10, 20, null, 30, 40, Infinity, 15, 25]));
    const ends = pieces.map((piece) => [piece[0]?.turn, piece.at(-1)?.turn]);
    expect(ends).toEqual([
      [0, 45],
      [135, 180],
      [270, 0],
    ]);
  });

  it('shows a value with no value beside it as a dot, because no line reaches it', async () => {
    const root = await draw([null, 20, null, 30, 40, null]);
    expect(dotsOf(root).map(({ turn }) => turn)).toEqual([60]);
  });

  it('starts the axis below zero when a value is below zero, and marks the ring of zero', async () => {
    const root = await draw([-10, 10, 20, 0]);
    const zero = Number(root.querySelector('.cf-chart-circle__ring--zero')?.getAttribute('r'));
    const line = piecesOf(root).flat();
    expect(zero).toBeGreaterThan(Math.min(...ringsOf(root)));
    expect(line.find(({ turn }) => turn === 270)?.radius).toBeCloseTo(zero, 1);
    expect(line[0]?.radius).toBeLessThan(zero);
    expect(Math.min(...line.map(({ radius }) => radius))).toBeGreaterThanOrEqual(Math.min(...ringsOf(root)) - 0.1);
  });

  it('gives each line a pattern of its own, the same in the plot and in the legend', async () => {
    const series = [...two, { key: 'c', label: 'Target' }];
    const host = await mountElement(TAG, { data: rows([1, 2, 3], [3, 2, 1]), series });
    const patterns = (where: string): string[] =>
      allInside(host, `${where} .cf-radial-line-chart__line`).map((line) => line.getAttribute('class') ?? '');
    expect(new Set(patterns('[part="legend"]')).size).toBe(3);
    expect(patterns('[part="plot"]')).toEqual(patterns('[part="legend"]'));
    expect(textsOf(host, '.cf-legend__label')).toEqual(['This year', 'Last year', 'Target']);
  });

  it('writes the numbers of the rings without the unit, and clear of the names of the categories', async () => {
    const data = Array.from({ length: 24 }, (_, i) => ({ label: `${String(i).padStart(2, '0')}:00`, values: { a: 50 + i * 6 } }));
    const root = await drawn(TAG, { data, series: one, unit: 'degrees Celsius', size: 'sm' }, [640, 280]);
    const boxes = [...root.querySelectorAll('[part="plot"] text')].map((text) => {
      const width = (text.textContent ?? '').length * 13 * 0.6;
      const x0 = Number(text.getAttribute('x')) - ({ middle: width / 2, end: width }[text.getAttribute('text-anchor') ?? ''] ?? 0);
      return { x0, x1: x0 + width, y: Number(text.getAttribute('y')) };
    });
    const numbers = textsOf(root.host, '.cf-chart-circle__number');
    expect(numbers.length).toBeGreaterThan(1);
    expect(numbers.join(' ')).not.toContain('degrees');
    const touching = boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => a.x0 < b.x1 + 4 && b.x0 < a.x1 + 4 && Math.abs(a.y - b.y) < 13 + 4));
    expect(touching).toEqual([]);
  });

  it('writes the unit once in the corner, and leaves it out where it would touch a name', async () => {
    const data = { data: rows([1, 2, 3, 4, 5, 6, 7, 8]), series: one, unit: 'degrees Celsius' };
    const wide = await drawn(TAG, data, [640, 360]);
    expect(textsOf(wide.host, '.cf-chart-circle__unit')).toEqual(['degrees Celsius']);
    const narrow = await drawn(TAG, { ...data, unit: 'degrees Celsius at the surface', size: 'sm' }, [400, 280]);
    expect(textsOf(narrow.host, '.cf-chart-circle__unit')).toEqual([]);
    const none = await drawn(TAG, { ...data, unit: '' }, [640, 360]);
    expect(textsOf(none.host, '.cf-chart-circle__unit')).toEqual([]);
  });

  it('has no legend for one line', async () => {
    const host = await mountElement(TAG, { data: rows([1, 2, 3]), series: one });
    expect(allInside(host, '[part="legend"]')).toEqual([]);
  });

  it('reads the category in the direction of the pointer, with a dot on each line', async () => {
    const root = await draw([10, 20, 30, 40], [40, 30, 20, 10]);
    const area = root.querySelector('.cf-chart-axis__hit');
    if (area) {
      await point(area, 'pointermove', { clientX: 590, clientY: 190 });
    }
    expect(dotsOf(root).map(({ turn }) => turn)).toEqual([90, 90]);
    expect(textsOf(root.host, '[part="tooltip"] .cf-chart-tooltip__value')).toEqual(['20', '30']);
    expect(textsOf(root.host, '[part="tooltip"] .cf-chart-tooltip__label')).toEqual(['P2', 'This year', 'Last year']);
  });
});

checkContract(import.meta.dirname, samples, {
  parts: ['tooltip'],
  classes: [
    'cf-radial-line-chart__dot',
    ...[5, 6, 7, 8].map((n) => `cf-radial-line-chart__series--s${n}`),
    'cf-radial-line-chart__spoke--active',
    'cf-radial-line-chart__tooltip-row',
  ],
});
