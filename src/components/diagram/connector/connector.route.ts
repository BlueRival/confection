// Finds the path of a connector: straight lines with square bends from one box to another, around the other boxes.

/** A point in the box that the connector draws in. */
export interface Point {
  readonly x: number;
  readonly y: number;
}
/** The edges of a box, in the same space. */
export interface Edges {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}
export const SIDES = ['top', 'right', 'bottom', 'left'] as const;
export type Side = (typeof SIDES)[number];

export interface RouteTask {
  readonly from: Edges;
  readonly to: Edges;
  /** The boxes that the path goes around. */
  readonly others: readonly Edges[];
  /** The sides that are allowed at each end. */
  readonly fromSides: readonly Side[];
  readonly toSides: readonly Side[];
  /** The size of the area. A path outside it could be cut off. */
  readonly area?: { readonly width: number; readonly height: number };
  /** How far each end lies from the middle of its side, where several connectors meet. */
  readonly fromShift?: number;
  readonly toShift?: number;
  /** The paths that are there already. This one crosses few of them, and runs along none. */
  readonly taken?: readonly (readonly Point[])[];
}

/** The longest first and last piece of a path, before its first bend, and the shortest. */
const [STUB, SHORT_STUB] = [24, 12];
/** The clear space between a path and a box that it passes. */
const CLEAR = 12;
/** What a bend costs, in pixels of path, what each point near the edge of the area or outside it costs, and what running through a box costs. */
const [BEND, OUTSIDE, HIT] = [60, 5000, 100_000];
/** What crossing another path costs, and what running along one costs. */
const [CROSS, ALONG] = [40, 3000];
/** The space between two paths that run beside each other. */
const LANE = 14;
/** The space that a path keeps from the edge of the area, for its label. */
const INSET = 10;

const OUT: Readonly<Record<Side, Point>> = { top: { x: 0, y: -1 }, right: { x: 1, y: 0 }, bottom: { x: 0, y: 1 }, left: { x: -1, y: 0 } };
const isAcross = (side: Side): boolean => side === 'left' || side === 'right';
const middleOf = ({ left, top, right, bottom }: Edges): Point => ({ x: (left + right) / 2, y: (top + bottom) / 2 });
const moved = ({ x, y }: Point, side: Side, by: number): Point => ({ x: x + OUT[side].x * by, y: y + OUT[side].y * by });

/** The point where a path leaves a side: its middle, moved along the side by the shift. */
const portOf = (box: Edges, side: Side, shift: number): Point => {
  const middle = middleOf(box);
  return isAcross(side) ? { x: box[side], y: middle.y + shift } : { x: middle.x + shift, y: box[side] };
};

/** The space between two boxes, along the direction in which they lie farther apart. */
const gapOf = (a: Edges, b: Edges): number => Math.max(b.left - a.right, a.left - b.right, b.top - a.bottom, a.top - b.bottom);

/** The path without points that change nothing, or null when it turns back on itself. */
const cleaned = (points: readonly Point[]): Point[] | null => {
  const kept: Point[] = [];
  for (const point of points) {
    const [before, last] = [kept.at(-2), kept.at(-1)];
    if (last && last.x === point.x && last.y === point.y) {
      continue;
    }
    if (before && last && ((before.x === last.x && last.x === point.x) || (before.y === last.y && last.y === point.y))) {
      if ((last.x - before.x) * (point.x - last.x) + (last.y - before.y) * (point.y - last.y) < 0) {
        return null;
      }
      kept.pop();
    }
    kept.push(point);
  }
  return kept;
};

const lengthOf = (points: readonly Point[]): number =>
  points.slice(1).reduce((sum, { x, y }, index) => sum + Math.abs(x - (points[index]?.x ?? x)) + Math.abs(y - (points[index]?.y ?? y)), 0);

const crosses = (a: Point, b: Point, box: Edges, clear: number): boolean =>
  Math.max(a.x, b.x) > box.left - clear &&
  Math.min(a.x, b.x) < box.right + clear &&
  Math.max(a.y, b.y) > box.top - clear &&
  Math.min(a.y, b.y) < box.bottom + clear;

/** How many times the path runs through a box. Its first piece may touch the box it leaves, and its last piece the box it goes to. */
const hitsOf = (points: readonly Point[], { from, to, others }: RouteTask): number => {
  let hits = 0;
  for (let index = 1; index < points.length; index += 1) {
    const [a, b] = [points[index - 1], points[index]];
    if (a && b) {
      hits += others.filter((box) => crosses(a, b, box, CLEAR - 1)).length;
      hits += index > 1 && crosses(a, b, from, 1) ? 1 : 0;
      hits += index < points.length - 1 && crosses(a, b, to, 1) ? 1 : 0;
    }
  }
  return hits;
};

/** How many bends of the path lie near the edge of the area or outside it. */
const strays = (points: readonly Point[], area: RouteTask['area']): number =>
  area ? points.slice(1, -1).filter(({ x, y }) => x < INSET || y < INSET || x > area.width - INSET || y > area.height - INSET).length : 0;

/** How far two stretches of the same line lie over each other. */
const shared = (a: readonly [number, number], b: readonly [number, number]): number =>
  Math.min(Math.max(...a), Math.max(...b)) - Math.max(Math.min(...a), Math.min(...b));

/** What one piece of a path costs because of one piece of another path. */
const meeting = (a: Point, b: Point, c: Point, d: Point): number => {
  const [isAcrossOne, isAcrossTwo] = [a.y === b.y, c.y === d.y];
  if (isAcrossOne !== isAcrossTwo) {
    return shared([a.x, b.x], [c.x, d.x]) >= 0 && shared([a.y, b.y], [c.y, d.y]) >= 0 ? CROSS : 0;
  }
  const apart = isAcrossOne ? Math.abs(a.y - c.y) : Math.abs(a.x - c.x);
  const beside = isAcrossOne ? shared([a.x, b.x], [c.x, d.x]) : shared([a.y, b.y], [c.y, d.y]);
  return apart < LANE / 2 && beside > 0 ? ALONG : 0;
};

const piecesOf = (points: readonly Point[]): (readonly [Point, Point])[] => points.slice(1).map((end, index) => [points[index] ?? end, end] as const);

const trafficOf = (points: readonly Point[], taken: RouteTask['taken'] = []): number => {
  const pieces = piecesOf(points);
  return taken.flatMap(piecesOf).reduce((sum, [c, d]) => sum + pieces.reduce((cost, [a, b]) => cost + meeting(a, b, c, d), 0), 0);
};

/** The straight line between two sides that face each other, where the place of one end lies in front of the other box. */
const straight = ({ from, to, fromShift = 0, toShift = 0 }: RouteTask, leave: Side, arrive: Side): Point[] | null => {
  const facing = OUT[leave].x + OUT[arrive].x === 0 && OUT[leave].y + OUT[arrive].y === 0;
  const ahead = (to[arrive] - from[leave]) * (OUT[leave].x + OUT[leave].y) > 0;
  if (!facing || !ahead) {
    return null;
  }
  const [low, high] = isAcross(leave) ? (['top', 'bottom'] as const) : (['left', 'right'] as const);
  const at = [
    { box: from, shift: fromShift },
    { box: to, shift: toShift },
  ]
    .toSorted((a, b) => a.box[high] - a.box[low] - (b.box[high] - b.box[low]))
    .map(({ box, shift }) => (box[low] + box[high]) / 2 + shift)
    .find((place) => [from, to].every((box) => place >= box[low] + 4 && place <= box[high] - 4));
  if (at === undefined) {
    return null;
  }
  const point = (along: number): Point => (isAcross(leave) ? { x: along, y: at } : { x: at, y: along });
  return [point(from[leave]), point(to[arrive])];
};

/** The places beside the boxes where a path can run. */
interface Lines {
  readonly xs: readonly number[];
  readonly ys: readonly number[];
}
const beside = (low: number, high: number): number[] => [CLEAR, STUB + LANE].flatMap((space) => [low - space, high + space]);
const linesOf = ({ from, to, others }: RouteTask): Lines => {
  const boxes = [from, to, ...others];
  return {
    xs: [...new Set(boxes.flatMap(({ left, right }) => beside(left, right)))],
    ys: [...new Set(boxes.flatMap(({ top, bottom }) => beside(top, bottom)))],
  };
};

/** The ways from one point to another with one bend, or with two bends on a line through a free place. */
function* ways(a: Point, b: Point, lines: Lines): Generator<Point[]> {
  yield [{ x: a.x, y: b.y }];
  yield [{ x: b.x, y: a.y }];
  for (const x of [(a.x + b.x) / 2, ...lines.xs]) {
    yield [
      { x, y: a.y },
      { x, y: b.y },
    ];
  }
  for (const y of [(a.y + b.y) / 2, ...lines.ys]) {
    yield [
      { x: a.x, y },
      { x: b.x, y },
    ];
  }
}

/** Every path between two sides that is worth a look. */
function* pathsBetween(task: RouteTask, leave: Side, arrive: Side, lines: Lines): Generator<Point[] | null> {
  const { from, to, fromShift = 0, toShift = 0 } = task;
  yield straight(task, leave, arrive);
  const stub = Math.min(STUB, Math.max(SHORT_STUB, gapOf(from, to) / 2));
  const [start, end] = [portOf(from, leave, fromShift), portOf(to, arrive, toShift)];
  const [a, b] = [moved(start, leave, stub), moved(end, arrive, stub)];
  for (const way of ways(a, b, lines)) {
    yield cleaned([start, a, ...way, b, end]);
  }
}

/** What a path costs, or Infinity as soon as it costs more than the best one so far. The dear parts are worked out last. */
const costOf = (path: readonly Point[], task: RouteTask, least: number): number => {
  const plain = lengthOf(path) + BEND * (path.length - 2) + OUTSIDE * strays(path, task.area);
  if (plain >= least) {
    return Infinity;
  }
  const free = plain + HIT * hitsOf(path, task);
  return free >= least ? Infinity : free + trafficOf(path, task.taken);
};

/** The best path: short, with few bends, and around the other boxes. Where no way is free it is the one that runs through the fewest boxes. */
export function routeOf(task: RouteTask): Point[] {
  const lines = linesOf(task);
  let best: Point[] = [];
  let least = Infinity;
  for (const leave of task.fromSides) {
    for (const arrive of task.toSides) {
      for (const path of pathsBetween(task, leave, arrive, lines)) {
        const cost = path ? costOf(path, task, least) : Infinity;
        if (path && cost < least) {
          [best, least] = [path, cost];
        }
      }
    }
  }
  return best;
}

/** The path as the text of an SVG path, with its bends rounded. */
export function pathText(points: readonly Point[], radius: number): string {
  return points
    .map((point, index) => {
      const [before, after] = [points[index - 1], points[index + 1]];
      if (!before) {
        return `M${point.x} ${point.y}`;
      }
      if (!after) {
        return `L${point.x} ${point.y}`;
      }
      const round = Math.min(radius, lengthOf([before, point]) / 2, lengthOf([point, after]) / 2);
      const toward = (other: Point): string => `${point.x + Math.sign(other.x - point.x) * round} ${point.y + Math.sign(other.y - point.y) * round}`;
      return round > 0 ? `L${toward(before)}Q${point.x} ${point.y} ${toward(after)}` : `L${point.x} ${point.y}`;
    })
    .join('');
}

/** The place for a label: a point on the longest piece of the path, a part of the way along it, and whether that piece runs across. A piece that runs across wins. */
export function labelPlace(points: readonly Point[], part: number): Point & { readonly across: boolean } {
  const pieces = points.slice(1).map((end, index) => {
    const start = points[index] ?? end;
    const across = start.y === end.y;
    return { start, end, across, weight: lengthOf([start, end]) * (across ? 1.6 : 1) };
  });
  const [longest] = pieces.toSorted((a, b) => b.weight - a.weight);
  if (!longest) {
    return { x: 0, y: 0, across: true };
  }
  const { start, end, across } = longest;
  return { x: start.x + (end.x - start.x) * part, y: start.y + (end.y - start.y) * part, across };
}
