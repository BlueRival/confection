// Where the things of a diagram go: how far each is from the start, by the connectors that lead to it, and its place beside the others at that distance.

/** A connector from one thing to another, by their numbers in the list of things. */
export type Way = readonly [from: number, to: number];

/** The place of one thing. */
export interface Place {
  /** How many steps it is from the start, from 0. */
  readonly rank: number;
  /** The first and the last track across the ranks that it lies in, from 0. */
  readonly first: number;
  readonly last: number;
}

const range = (count: number): number[] => Array.from({ length: count }, (_, index) => index);
const targetsOf = (count: number, ways: readonly Way[]): number[][] =>
  range(count).map((one) => ways.filter(([from]) => from === one).map(([, to]) => to));

/** Visits everything that can be reached from the roots, depth first. Tells `back` each way that leads back into the path that it is on, and gives the things in the order in which they are done. */
const visit = (roots: readonly number[], targets: readonly (readonly number[])[], back: (way: Way) => void = () => {}): number[] => {
  const [open, done] = [new Set<number>(), new Set<number>()];
  for (const root of roots) {
    const path = done.has(root) ? [] : [{ at: root, next: 0 }];
    open.add(root);
    for (let step = path.at(-1); step; step = path.at(-1)) {
      const to = targets[step.at]?.[step.next];
      step.next += 1;
      if (to === undefined) {
        path.pop();
        open.delete(step.at);
        done.add(step.at);
      } else if (open.has(to)) {
        back([step.at, to]);
      } else if (!done.has(to)) {
        open.add(to);
        path.push({ at: to, next: 0 });
      }
    }
  }
  return [...done];
};

/** The ways that lead on. A way that leads back to where the path came from, such as "try again", moves nothing. */
const onward = (count: number, ways: readonly Way[]): Way[] => {
  const isReached = new Set(ways.map(([, to]) => to));
  const starts = range(count).toSorted((a, b) => Number(isReached.has(a)) - Number(isReached.has(b)));
  const back = new Set<string>();
  visit(starts, targetsOf(count, ways), (way) => back.add(way.join()));
  return ways.filter((way) => !back.has(way.join()));
};

/** How far each thing is from the start: one further than the furthest thing that leads to it. */
export function ranksOf(count: number, ways: readonly Way[]): number[] {
  const forward = onward(count, ways);
  const ranks = range(count).map(() => 0);
  const targets = targetsOf(count, forward);
  // Last done first: each thing comes before everything it leads to.
  for (const from of visit(range(count), targets).toReversed()) {
    for (const to of targets[from] ?? []) {
      ranks[to] = Math.max(ranks[to] ?? 0, (ranks[from] ?? 0) + 1);
    }
  }
  return ranks;
}

/**
 * Places the things as a tree: each follows the first thing that leads to it, and the things that follow one thing lie beside each other. No two things get the same
 * place. With `center` a thing lies in the middle of those that follow it, else level with the first of them.
 */
export function placesOf(count: number, ways: readonly Way[], align: 'center' | 'start'): Place[] {
  const forward = onward(count, ways);
  const ranks = ranksOf(count, ways);
  const parents = range(count).map((one) => forward.find(([from, to]) => to === one && ranks[from] === (ranks[one] ?? 0) - 1)?.[0]);
  const children = range(count).map((one) => range(count).filter((other) => parents[other] === one));
  const places: Place[] = [];
  let track = 0;
  // Those that follow a thing are done before it.
  for (const one of visit(
    range(count).filter((each) => parents[each] === undefined),
    children,
  )) {
    const under = (children[one] ?? []).flatMap((child) => places[child] ?? []);
    const [first, last] = [under[0]?.first, under.at(-1)?.last];
    const rank = ranks[one] ?? 0;
    if (first === undefined || last === undefined) {
      places[one] = { rank, first: track, last: track };
      track += 1;
    } else {
      places[one] = { rank, first, last: align === 'center' ? last : first };
    }
  }
  return align === 'center' ? widened(places, forward) : places;
}

/** The places, with each thing over the tracks of those that lead to it. One after another, so that no two things take the same free track. */
const widened = (places: readonly Place[], forward: readonly Way[]): Place[] => {
  const all = [...places];
  for (const [one, place] of places.entries()) {
    all[one] = between(
      place,
      all,
      forward.filter(([, to]) => to === one).map(([from]) => from),
    );
  }
  return all;
};

/** The place of a thing that several others lead to, over the tracks of all of them where nothing else lies there. */
const between = (place: Place, places: readonly Place[], leading: readonly number[]): Place => {
  const before = leading.flatMap((one) => places[one] ?? []).filter(({ rank }) => rank === place.rank - 1);
  if (before.length < 2) {
    return place;
  }
  const first = Math.min(place.first, ...before.map((one) => one.first));
  const last = Math.max(place.last, ...before.map((one) => one.last));
  const isFree = places.every((other) => other === place || other.rank !== place.rank || other.last < first || other.first > last);
  return isFree ? { rank: place.rank, first, last } : place;
};

/** Places the things in lanes: each at its distance from the start, in the lane it belongs to. Two things in one lane at the same distance lie beside each other. */
export function placesInLanes(lanes: readonly number[], ways: readonly Way[]): Place[] {
  const ranks = ranksOf(lanes.length, ways);
  return lanes.map((lane, one) => {
    const before = lanes.filter((other, index) => index < one && other === lane && ranks[index] === ranks[one]).length;
    return { rank: ranks[one] ?? 0, first: before, last: before };
  });
}
