import { describe, expect, it } from 'vitest';
import { levelOf, levelPath, lifelineOf } from './connector.level.ts';

const [LEFT, RIGHT] = [
  { left: 0, right: 100, top: 0, bottom: 40 },
  { left: 300, right: 400, top: 0, bottom: 40 },
];

const show = (points: readonly { x: number; y: number }[]): string => points.map(({ x, y }) => `${x},${y}`).join(' ');

describe('a connector at a level', () => {
  it('has four numbers, and else there is no level', () => {
    expect(levelOf(' 120 5 0 0')).toEqual({ up: 120, insets: [5, 0], drop: 0 });
    expect([levelOf(''), levelOf('120 5'), levelOf('a b c d')]).toEqual([undefined, undefined, undefined]);
  });

  it('runs between the middles of its ends in either way, and stops before them', () => {
    const level = { up: 100, insets: [5, 0], drop: 0 } as const;
    expect(show(levelPath(level, LEFT, RIGHT, { height: 300, side: 1 }))).toBe('55,200 350,200');
    expect(show(levelPath(level, RIGHT, LEFT, { height: 300, side: 1 }))).toBe('345,200 50,200');
    expect(show(levelPath({ ...level, drop: 32 }, LEFT, LEFT, { height: 300, side: 1 }))).toBe('55,200 71,200 71,232 55,232');
    expect(show(levelPath({ ...level, drop: 32 }, LEFT, LEFT, { height: 300, side: -1 }))).toBe('45,200 29,200 29,232 45,232');
  });

  it('leaves a line under each end', () => {
    expect(lifelineOf(RIGHT)).toMatchObject({ left: 342, right: 358, top: 40 });
  });
});
