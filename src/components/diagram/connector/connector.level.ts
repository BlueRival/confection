// A connector at a level: a straight line across, at a height that a sequence diagram gives, between the middles of its two ends.
import type { Edges, Point } from './connector.route';

export interface Level {
  /** How far the line lies above the lower edge of the area. */
  readonly up: number;
  /** How far the line stops before the middle of its first and of its second end. */
  readonly insets: readonly [number, number];
  /** How far the line comes back below where it left, for a connector from an end to itself. */
  readonly drop: number;
}

/** How far a line from an end to itself goes to the side. */
const LOOP = 16;
/** The space between a line that runs down and a label. */
const CLEAR = 8;

/** Reads the level from the custom property that a sequence diagram sets: four numbers in px. */
export function levelOf(text: string): Level | undefined {
  const numbers = text.trim().split(/\s+/).map(Number);
  const [up = 0, first = 0, second = 0, drop = 0] = numbers;
  return numbers.length === 4 && numbers.every(Number.isFinite) ? { up, insets: [first, second], drop } : undefined;
}

const middle = ({ left, right }: Edges): number => Math.round((left + right) / 2);

/** The path of a connector at a level. `side` is where a line from an end to itself goes: 1 for the right, -1 for the left. */
export function levelPath(
  { up, insets: [first, second], drop }: Level,
  from: Edges,
  to: Edges,
  { height, side }: { height: number; side: 1 | -1 },
): Point[] {
  const y = height - up;
  const [start, end] = [middle(from), middle(to)];
  if (drop > 0) {
    const [near, far] = [start + side * first, start + side * (first + LOOP)];
    return [
      { x: near, y },
      { x: far, y },
      { x: far, y: y + drop },
      { x: near, y: y + drop },
    ];
  }
  const way = Math.sign(end - start);
  return [
    { x: start + way * first, y },
    { x: end - way * second, y },
  ];
}

/** The line that runs down from an end. A label keeps clear of it, with a small space. */
export const lifelineOf = (box: Edges): Edges => ({
  left: middle(box) - CLEAR,
  right: middle(box) + CLEAR,
  top: box.bottom,
  bottom: Number.MAX_SAFE_INTEGER,
});
