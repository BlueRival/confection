import { describe, expect, it } from 'vitest';
import './radial-chart.tsx';
import { checkReading, readKeys } from '../../../../spec-support/chart-reading.ts';
import { checkContract } from '../../../../spec-support/contract.ts';
import { drawn } from '../../../../spec-support/drawn.ts';
import { rendered } from '../../../../spec-support/mount.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import { allInside, point, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { samples } from './radial-chart.samples.ts';

const TAG = 'cf-radial-chart';
const CENTER = [300, 180] as const;
const one = [{ key: 'a', label: 'This year' }];
const two = [...one, { key: 'b', label: 'Last year' }];
const rows = (a: SettingValue[], b: SettingValue[] = []): Record<string, SettingValue>[] =>
  a.map((value, i) => ({ label: `P${i + 1}`, values: { a: value, b: b[i] } }));
const draw = (a: SettingValue[], b?: SettingValue[]): Promise<ShadowRoot> =>
  drawn(TAG, { type: 'line', data: rows(a, b), series: b ? two : one }, [600, 360]);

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
  (root.querySelector('[part="plot"] .cf-radial-chart__line')?.getAttribute('d') ?? '')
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
  [...root.querySelectorAll('.cf-radial-chart__dot')].map((dot) => placeOf(Number(dot.getAttribute('cx')), Number(dot.getAttribute('cy'))));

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
  [...root.querySelectorAll('[part="plot"] .cf-radial-chart__bar')].map((path) => {
    const [left = 0, foot = 0, , , end = 0, , , , right = 0] = (path.getAttribute('d') ?? '').match(/[\d.]+/g)?.map(Number) ?? [];
    return { width: right - left, length: foot - end, foot, turn: Number(/rotate\(([\d.]+)/.exec(path.getAttribute('transform') ?? '')?.[1]) };
  });

describe('the bars of a radial chart', () => {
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

  it('leaves out the bar of a category with no value or zero, and keeps its place', async () => {
    const root = await drawn(TAG, { data: parts(null, 0, 8) }, [600, 360]);
    expect(barsOf(root).map(({ turn }) => turn)).toEqual([240]);
    expect(textsOf(root.host, '.cf-chart-axis__category')).toEqual(['P1', 'P2', 'P3']);
    expect(textsOf(root.host, 'td')).toEqual(['No data', '0', '8']);
  });

  it('draws a value below zero from the ring of zero inward', async () => {
    const root = await drawn(TAG, { data: parts(10, -10) }, [600, 360]);
    const zero = numberOf(root.querySelector('.cf-chart-circle__ring--zero'), 'r');
    const [up, down] = barsOf(root);
    expect(up?.foot).toBeCloseTo(180 - zero, 1);
    expect(down?.foot).toBeCloseTo(180 - zero, 1);
    expect(down?.length).toBeCloseTo(-(up?.length ?? 0), 1);
  });

  it('stands the bars of two series side by side, and draws a line over them', async () => {
    const series = [...two, { key: 'c', label: 'Target', type: 'line' }];
    const data = [1, 2, 3].map((value) => ({ label: `P${value}`, values: { a: value, b: value, c: value } }));
    const root = await drawn(TAG, { data, series }, [600, 360]);
    const lefts = [...root.querySelectorAll('[part="plot"] .cf-radial-chart__bar')].map((bar) =>
      Number.parseFloat(bar.getAttribute('d')?.slice(1) ?? ''),
    );
    const { width } = present(barsOf(root)[0]);
    expect(lefts).toHaveLength(6);
    expect((lefts[3] ?? 0) - (lefts[0] ?? 0)).toBeGreaterThan(width);
    expect(piecesOf(root)).toHaveLength(1);
    expect(textsOf(root.host, '.cf-legend__label')).toEqual(['This year', 'Last year', 'Target']);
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
    expect(root.querySelector('.cf-radial-chart__bar--active')?.getAttribute('transform')).toContain('rotate(0 ');
  });

  it('draws the values of a chart without series as its type says, in its color', async () => {
    const root = await drawn(TAG, { data: parts(1, 2, 3), type: 'line', color: 6 }, [600, 360]);
    expect(barsOf(root)).toEqual([]);
    expect(root.querySelector('.cf-radial-chart__series--s6 .cf-radial-chart__line')).not.toBeNull();
    const bars = await drawn(TAG, { data: parts(1, 2, 3), color: 3 }, [600, 360]);
    expect(bars.querySelectorAll('.cf-radial-chart__series--s3 .cf-radial-chart__bar')).toHaveLength(3);
  });

  it('lists every value in the table, under the names the page gives', async () => {
    const host = await mountElement(TAG, { data: parts(25, 75), categoryLabel: 'Month', valueLabel: 'Bookings' });
    expect(textsOf(host, 'th, td')).toEqual(['Month', 'Bookings', 'P1', '25', 'P2', '75']);
  });
});

describe('the lines of a radial chart', () => {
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
    const zero = Math.min(...ringsOf(root));
    const outer = Math.max(...ringsOf(root));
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
    const host = await mountElement(TAG, { data: rows([1, 2, 3], [3, 2, 1]), type: 'line', series });
    const patterns = (where: string): string[] => allInside(host, `${where} .cf-radial-chart__line`).map((line) => line.getAttribute('class') ?? '');
    expect(new Set(patterns('[part="legend"]')).size).toBe(3);
    expect(patterns('[part="plot"]')).toEqual(patterns('[part="legend"]'));
    expect(textsOf(host, '.cf-legend__label')).toEqual(['This year', 'Last year', 'Target']);
  });

  it('writes the numbers of the rings without the unit, and clear of the names of the categories', async () => {
    const data = Array.from({ length: 24 }, (_, i) => ({ label: `${String(i).padStart(2, '0')}:00`, values: { a: 50 + i * 6 } }));
    const root = await drawn(TAG, { data, type: 'line', series: one, unit: 'degrees Celsius', size: 'sm' }, [640, 280]);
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
    const data = { data: rows([1, 2, 3, 4, 5, 6, 7, 8]), type: 'line', series: one, unit: 'degrees Celsius' };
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
  settings: ['color', 'type', 'valueLabel'],
  parts: ['tooltip'],
  classes: [
    'cf-radial-chart__bar--active',
    'cf-radial-chart__dot',
    ...[4, 5, 6, 7, 8].map((n) => `cf-radial-chart__series--s${n}`),
    'cf-radial-chart__spoke--active',
    'cf-radial-chart__tooltip-row',
  ],
});
