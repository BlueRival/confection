import * as fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { SIDES, labelPlace, pathText, routeOf } from './connector.route.ts';
import type { Edges, Point, RouteTask } from './connector.route.ts';

const box = (left: number, top: number, width = 100, height = 40): Edges => ({ left, top, right: left + width, bottom: top + height });
const route = (from: Edges, to: Edges, more: Partial<RouteTask> = {}): Point[] =>
  routeOf({ from, to, others: [], fromSides: SIDES, toSides: SIDES, ...more });
const show = (points: readonly Point[]): string => points.map(({ x, y }) => `${x},${y}`).join(' ');
const lowest = (points: readonly Point[]): number => Math.max(...points.map(({ y }) => y));
const isSquare = (points: readonly Point[]): boolean => points.slice(1).every(({ x, y }, index) => x === points[index]?.x || y === points[index]?.y);
/** Whether a path runs through a box. */
const through = (points: readonly Point[], { left, top, right, bottom }: Edges): boolean =>
  points
    .slice(1)
    .some(
      (b, index) =>
        Math.max(points[index]?.x ?? b.x, b.x) > left &&
        Math.min(points[index]?.x ?? b.x, b.x) < right &&
        Math.max(points[index]?.y ?? b.y, b.y) > top &&
        Math.min(points[index]?.y ?? b.y, b.y) < bottom,
    );

describe('the path of a connector', () => {
  it('is a straight line between boxes beside each other and above each other', () => {
    expect(show(route(box(0, 0), box(200, 0)))).toBe('100,20 200,20');
    expect(show(route(box(0, 0), box(0, 200)))).toBe('50,40 50,200');
  });

  it('is straight from the middle of the smaller box when that lies in front of the larger one', () => {
    expect(show(route(box(0, 0, 100, 200), box(200, 20)))).toBe('100,40 200,40');
  });

  it('has one bend to a box that lies across the corner', () => {
    expect(show(route(box(0, 0), box(200, 200)))).toBe('100,20 250,20 250,200');
  });

  it('goes around a box that is in the way', () => {
    const wall = box(150, -20, 40, 80);
    const path = route(box(0, 0), box(240, 0), { others: [wall] });
    expect(through(path, wall)).toBe(false);
    expect(isSquare(path)).toBe(true);
  });

  it('stays inside the area when there is a way', () => {
    const task = { others: [box(150, 0)], area: { width: 440, height: 200 } };
    const path = route(box(0, 0), box(300, 0), task);
    expect(path.every(({ y }) => y >= 0)).toBe(true);
    expect(route(box(0, 0), box(300, 0), { others: task.others }).some(({ y }) => y < 0)).toBe(true);
  });

  it('leaves and arrives at the sides it is told to', () => {
    const path = route(box(0, 0), box(200, 0), { fromSides: ['bottom'], toSides: ['bottom'] });
    expect([path[0], path.at(-1)]).toEqual([
      { x: 50, y: 40 },
      { x: 250, y: 40 },
    ]);
    expect(path).toHaveLength(4);
  });

  it('keeps two connectors between the same boxes apart', () => {
    const [one, two] = [-14, 14].map((shift) => route(box(0, 0, 100, 80), box(200, 0, 100, 80), { fromShift: shift, toShift: shift }));
    expect([show(one ?? []), show(two ?? [])]).toEqual(['100,26 200,26', '100,54 200,54']);
  });

  it('runs beside another path, not along it', () => {
    const [from, to] = [box(0, 0), box(300, 0)];
    const others = [box(150, 0)];
    const first = route(from, to, { others, fromSides: ['bottom'], toSides: ['bottom'] });
    const second = route(from, to, { others, fromSides: ['bottom'], toSides: ['bottom'], fromShift: 14, toShift: -14, taken: [first] });
    expect(Math.abs(lowest(first) - lowest(second))).toBeGreaterThanOrEqual(7);
  });

  it('is square, and runs through none of the two boxes it joins, wherever they are', async () => {
    const place = fc.integer({ min: 0, max: 600 });
    await fc.assert(
      fc.property(place, place, place, place, (x1, y1, x2, y2) => {
        const [from, to] = [box(x1, y1), box(x2, y2)];
        fc.pre(Math.max(x2 - x1 - 100, x1 - x2 - 100, y2 - y1 - 40, y1 - y2 - 40) >= 24);
        const path = route(from, to);
        expect(path.length).toBeGreaterThan(1);
        expect([isSquare(path), through(path, from), through(path, to)]).toEqual([true, false, false]);
      }),
    );
  });

  it('is drawn through a box when there is no way around, rather than not at all', () => {
    expect(route(box(0, 0), box(200, 0), { others: [box(-500, -500, 2000, 2000)] }).length).toBeGreaterThan(1);
  });
});

describe('the drawing of a path', () => {
  const PATH = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 100, y: 10 },
  ];

  it('rounds its bends, at most by half of the shorter piece, and leaves them square without a radius', () => {
    expect(pathText(PATH, 8)).toBe('M0 0L95 0Q100 0 100 5L100 10');
    expect(pathText(PATH, 0)).toBe('M0 0L100 0L100 10');
  });

  it('has its label on the longest piece, and rather on one that runs across', () => {
    expect(labelPlace(PATH, 0.5)).toEqual({ x: 50, y: 0, across: true });
    expect(
      labelPlace(
        [
          { x: 0, y: 0 },
          { x: 0, y: 120 },
          { x: 100, y: 120 },
        ],
        0.5,
      ),
    ).toEqual({ x: 50, y: 120, across: true });
    expect(
      labelPlace(
        [
          { x: 0, y: 0 },
          { x: 0, y: 120 },
        ],
        0.25,
      ),
    ).toEqual({ x: 0, y: 30, across: false });
    expect(labelPlace([], 0.5)).toEqual({ x: 0, y: 0, across: true });
  });
});
