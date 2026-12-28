// Lays out all connectors of a drawing together, so that two of them never look like one.
import { routeOf } from './connector.route';
import type { Edges, Point, RouteTask, Side } from './connector.route';

/** One connector to lay out. An end is named by a key, such as its element. */
export interface Job<Key> {
  readonly from: Key;
  readonly to: Key;
  readonly fromSides: readonly Side[];
  readonly toSides: readonly Side[];
  /** How the line looks. Lines that look the same may leave a side at the same place, as the branches of a tree do. */
  readonly look: string;
}

/** The largest space between two connectors on one side of a box: enough for a label on each. A label is wider than it is high, so the top and the bottom have more. */
const [APART, APART_ABOVE] = [28, 48];

interface End<Key> {
  readonly job: Job<Key>;
  readonly role: 'from' | 'to';
  readonly side: Side;
}

const sideAt = ({ x, y }: Point, box: Edges): Side => {
  if (x === box.left || x === box.right) {
    return x === box.left && y !== box.top && y !== box.bottom ? 'left' : sideAcross(x, y, box);
  }
  return y === box.top ? 'top' : 'bottom';
};
const sideAcross = (x: number, y: number, box: Edges): Side => {
  if (y === box.top || y === box.bottom) {
    return y === box.top ? 'top' : 'bottom';
  }
  return x === box.right ? 'right' : 'left';
};

const samePair = <Key>(a: Job<Key>, b: Job<Key>): boolean => (a.from === b.from && a.to === b.to) || (a.from === b.to && a.to === b.from);

/** Whether two ends may lie at the same place of a side: they look the same, go the same way, and go to different boxes. */
const mayMerge = <Key>(a: End<Key>, b: End<Key>): boolean => a.role === b.role && a.job.look === b.job.look && !samePair(a.job, b.job);

/** The ends on one side of a box in the groups that share a place, in the order of the boxes they go to. */
const placesOn = <Key>(ends: readonly End<Key>[], boxes: ReadonlyMap<Key, Edges>, side: Side): End<Key>[][] => {
  const aim = ({ job, role }: End<Key>): number => {
    const box = boxes.get(role === 'from' ? job.to : job.from);
    const isAcross = side === 'left' || side === 'right';
    return box ? (isAcross ? box.top + box.bottom : box.left + box.right) : 0;
  };
  const groups: End<Key>[][] = [];
  for (const end of ends.toSorted((a, b) => aim(a) - aim(b))) {
    const group = groups.find((others) => others.every((other) => mayMerge(end, other)));
    if (group) {
      group.push(end);
    } else {
      groups.push([end]);
    }
  }
  return groups;
};

/** The path of each connector, in the order of the jobs. A connector whose end has no box gets no path. */
export function layoutOf<Key>(jobs: readonly Job<Key>[], boxes: ReadonlyMap<Key, Edges>, area: RouteTask['area']): Point[][] {
  const taskOf = (job: Job<Key>): RouteTask | null => {
    const [from, to] = [boxes.get(job.from), boxes.get(job.to)];
    const others = [...boxes].filter(([key]) => key !== job.from && key !== job.to).map(([, box]) => box);
    return from && to && job.from !== job.to ? { from, to, others, area, fromSides: job.fromSides, toSides: job.toSides } : null;
  };
  // First each connector takes the sides that are best for it alone.
  const tasks = jobs.map((job) => ({ job, task: taskOf(job) }));
  const ends = tasks.flatMap(({ job, task }) => {
    const path = task ? routeOf(task) : [];
    const [first, last] = [path[0], path.at(-1)];
    return task && first && last
      ? [
          { job, role: 'from' as const, side: sideAt(first, task.from) },
          { job, role: 'to' as const, side: sideAt(last, task.to) },
        ]
      : [];
  });
  // Then the connectors that meet on a side get places beside each other, and each path keeps clear of those before it.
  const shifts = shiftsOf(ends, boxes);
  const done: { readonly job: Job<Key>; readonly path: Point[] }[] = [];
  for (const { job, task } of tasks) {
    const [start, end] = (['from', 'to'] as const).map((role) => ends.find((one) => one.job === job && one.role === role));
    const taken = done.filter((other) => !(other.job.look === job.look && sharesEnd(other.job, job))).map(({ path }) => path);
    const path =
      task && start && end
        ? routeOf({ ...task, fromSides: [start.side], toSides: [end.side], fromShift: shifts.get(start) ?? 0, toShift: shifts.get(end) ?? 0, taken })
        : [];
    done.push({ job, path });
  }
  return done.map(({ path }) => path);
}

const sharesEnd = <Key>(a: Job<Key>, b: Job<Key>): boolean => (a.from === b.from || a.to === b.to) && !samePair(a, b);

/** How far each end lies from the middle of its side. */
function shiftsOf<Key>(ends: readonly End<Key>[], boxes: ReadonlyMap<Key, Edges>): Map<End<Key>, number> {
  const shifts = new Map<End<Key>, number>();
  for (const [key, box] of boxes) {
    for (const side of ['top', 'right', 'bottom', 'left'] as const) {
      const here = ends.filter((end) => end.side === side && end.job[end.role] === key);
      const places = placesOn(here, boxes, side);
      const [length, most] = side === 'left' || side === 'right' ? [box.bottom - box.top, APART] : [box.right - box.left, APART_ABOVE];
      const apart = Math.min(most, length / (places.length + 1));
      places.forEach((group, index) => group.forEach((end) => shifts.set(end, Math.round((index - (places.length - 1) / 2) * apart))));
    }
  }
  return shifts;
}
