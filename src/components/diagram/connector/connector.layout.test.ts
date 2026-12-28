import { describe, expect, it } from 'vitest';
import { layoutOf } from './connector.layout.ts';
import type { Job } from './connector.layout.ts';
import { SIDES } from './connector.route.ts';
import type { Edges, Point } from './connector.route.ts';

const box = (left: number, top: number, width = 100, height = 60): Edges => ({ left, top, right: left + width, bottom: top + height });
const job = (from: string, to: string, look = 'solid', more: Partial<Job<string>> = {}): Job<string> => ({
  from,
  to,
  look,
  fromSides: SIDES,
  toSides: SIDES,
  ...more,
});
const layout = (jobs: readonly Job<string>[], boxes: Readonly<Record<string, Edges>>): Point[][] =>
  layoutOf(jobs, new Map(Object.entries(boxes)), { width: 1000, height: 1000 });
const ROW = { a: box(100, 100), b: box(400, 100), c: box(700, 100) };

describe('the connectors of one drawing', () => {
  it('lie beside each other when they join the same two boxes', () => {
    const [one, two] = layout([job('a', 'b'), job('b', 'a')], ROW);
    expect([one?.length, two?.length]).toEqual([2, 2]);
    expect(Math.abs((one?.[0]?.y ?? 0) - (two?.[0]?.y ?? 0))).toBe(20);
  });

  it('meet a side at places of their own when they look different', () => {
    const boxes = { a: box(400, 100), b: box(100, 400), c: box(700, 400) };
    const sides = { fromSides: ['bottom'], toSides: ['top'] } as const;
    const [left, right] = layout([job('a', 'c', 'dashed', sides), job('a', 'b', 'solid', sides)], boxes);
    // In the order of the boxes they go to, so they do not cross.
    expect(left?.[0]?.x).toBeGreaterThan(right?.[0]?.x ?? 0);
  });

  it('leave a side at one place when they look the same, as the branches of a tree', () => {
    const boxes = { a: box(400, 100), b: box(100, 400), c: box(700, 400) };
    const sides = { fromSides: ['bottom'], toSides: ['top'] } as const;
    const [left, right] = layout([job('a', 'b', 'solid', sides), job('a', 'c', 'solid', sides)], boxes);
    expect(left?.[0]).toEqual(right?.[0]);
    expect(left?.[1]).toEqual(right?.[1]);
  });

  it('are left out when an end has no box, or both ends are the same', () => {
    expect(layout([job('a', 'nothing'), job('a', 'a'), job('a', 'b')], ROW).map((path) => path.length)).toEqual([0, 0, 2]);
  });
});
