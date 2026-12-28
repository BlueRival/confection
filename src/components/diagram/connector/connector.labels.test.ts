import { describe, expect, it } from 'vitest';
import { labelCenter, spotsOf } from './connector.labels.ts';
import type { Tag } from './connector.labels.ts';
import type { Point } from './connector.route.ts';

const path = (...corners: readonly (readonly [number, number])[]): Point[] => corners.map(([x, y]) => ({ x, y }));
const tag = (points: Point[], more: Partial<Tag> = {}): Tag => ({ path: points, width: 40, beside: 0, ...more });

const at = (across: boolean, beside: 0 | 1 | -1): Point => labelCenter({ x: 100, y: 100, across }, { width: 40, beside });

describe('the labels of a drawing', () => {
  it('are in the middle of the longest piece, and on one across the page before one down it', () => {
    expect(spotsOf([tag(path([0, 0], [100, 0]))], [])).toEqual([{ x: 50, y: 0, across: true }]);
    expect(spotsOf([tag(path([0, 0], [0, 120], [100, 120]))], [])).toEqual([{ x: 50, y: 120, across: true }]);
  });

  it('keep clear of each other where two lines run close to each other', () => {
    const [one, two] = spotsOf([tag(path([0, 0], [300, 0])), tag(path([0, 12], [300, 12]))], []);
    expect(Math.abs((one?.x ?? 0) - (two?.x ?? 0))).toBeGreaterThanOrEqual(40);
  });

  it('keep clear of the other lines and of the boxes', () => {
    const [spot] = spotsOf([tag(path([0, 0], [300, 0])), tag(path([150, -50], [150, 50]), { width: 0 })], []);
    expect(Math.abs((spot?.x ?? 150) - 150)).toBeGreaterThan(20);
    const [beside] = spotsOf([tag(path([0, 0], [300, 0]))], [{ left: 120, right: 180, top: -20, bottom: 20 }]);
    expect(Math.abs((beside?.x ?? 150) - 150)).toBeGreaterThan(50);
  });

  it('lie beside a line down, on the side that is asked for, and above a line across', () => {
    expect([at(false, 0), at(false, 1), at(false, -1)].map(({ x }) => x)).toEqual([100, 135, 65]);
    expect([at(true, 0), at(true, 1)].map(({ y }) => y)).toEqual([100, 74]);
  });

  it('have a spot also for a connector without a path', () => {
    expect(spotsOf([tag([])], [])).toEqual([{ x: 0, y: 0, across: true }]);
  });
});
