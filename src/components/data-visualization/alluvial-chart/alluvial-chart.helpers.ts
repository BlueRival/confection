// Where the items and the flows of an alluvial chart go. Every stage is a column. An item is as high as the larger of what comes in and what goes out.
import type { AlluvialBand, AlluvialLayout, AlluvialNode, Flow, Order, Slot } from './alluvial-chart.types';

/** The room between two items of a stage, in px. A name of one line fits in it, so the names of two small items never touch. */
export const NODE_GAP = 20;
/** The thinnest band, so that a very small flow beside a very large one can still be seen. */
const THINNEST = 1.5;
const SERIES_COLORS = 8;
/** How often the items are put in order by what they are joined to. More rounds change nothing in charts of this size. */
const ROUNDS = 4;

interface Item {
  readonly name: string;
  readonly stage: number;
  readonly out: Link[];
  readonly in: Link[];
}
interface Link {
  readonly from: Item;
  readonly to: Item;
  readonly value: number;
}

const sum = (values: readonly number[]): number => values.reduce((total, value) => total + value, 0);
const amount = (links: readonly Link[]): number => sum(links.map(({ value }) => value));
const sizeOf = (item: Item): number => Math.max(amount(item.in), amount(item.out));

/** The flows that can be drawn: those with an amount above zero. */
export const flowsIn = (data: readonly Flow[]): Flow[] => data.filter(({ value }) => Number.isFinite(value) && value > 0);

const stagesAreGiven = (flows: readonly Flow[]): boolean => flows.some(({ stage }) => stage !== undefined);

// Moves every item behind all that flow into it, one step in each round. Gives the first flow that still moved an item.
function moveBehind(stages: Map<string, number>, flows: readonly Flow[]): Flow | undefined {
  const moved = flows.filter(({ from, to }) => {
    const [before, now] = [stages.get(from) ?? 0, stages.get(to) ?? 0];
    stages.set(from, before);
    stages.set(to, Math.max(now, before + 1));
    return now <= before;
  });
  return moved[0];
}

// The stage of each item, from what flows into it. A chart without a circle settles after as many rounds as it has items.
function workedOut(flows: readonly Flow[]): { readonly stages: Map<string, number>; readonly circle?: Flow } {
  const stages = new Map(flows.flatMap(({ from, to }) => [from, to]).map((name): [string, number] => [name, 0]));
  for (let round = 0; round <= stages.size; round += 1) {
    if (!moveBehind(stages, flows)) {
      return { stages };
    }
  }
  const circle = moveBehind(stages, flows);
  return circle ? { stages, circle } : { stages };
}

/** A flow that leads back to where it came from, which this drawing cannot show. */
export const circleIn = (flows: readonly Flow[]): Flow | undefined => (stagesAreGiven(flows) ? undefined : workedOut(flows).circle);

// The items with their flows, in the order in which the data names them.
function itemsOf(flows: readonly Flow[]): Item[] {
  const stages = stagesAreGiven(flows) ? null : workedOut(flows).stages;
  const items = new Map<string, Item>();
  const itemAt = (name: string, stage: number): Item => {
    const key = JSON.stringify([stage, name]);
    const item = items.get(key) ?? { name, stage, out: [], in: [] };
    items.set(key, item);
    return item;
  };
  for (const { from, to, value, stage = 1 } of flows) {
    const source = itemAt(from, stages?.get(from) ?? stage - 1);
    const target = itemAt(to, stages?.get(to) ?? stage);
    const link = { from: source, to: target, value };
    source.out.push(link);
    target.in.push(link);
  }
  return [...items.values()];
}

// The mean place of the items at the other end of the links, weighted by their amounts, or the own place of an item without links on that side.
const pull = (links: readonly Link[], end: (link: Link) => number, own: number): number =>
  links.length ? sum(links.map((link) => link.value * end(link))) / amount(links) : own;

// The place of an item in the stated order of its stage. Those that the order does not name share the place after the last.
function placeIn(order: Order, { name, stage }: Item): number {
  const names = order[stage] ?? [];
  const index = names.indexOf(name);
  return index === -1 ? names.length : index;
}

// The columns of items. A stated order comes first. Without one, an item that is in several stages keeps the order of the data, so that it stands in the
// same place in each, and all other items go next to what they are joined to, so that few bands cross.
function columnsOf(items: readonly Item[], keepOrder: boolean, order: Order): Item[][] {
  const count = Math.max(0, ...items.map(({ stage }) => stage + 1));
  const names = [...new Set(items.map(({ name }) => name))];
  const columns = Array.from({ length: count }, (_, stage) =>
    items
      .filter((item) => item.stage === stage)
      .toSorted((a, b) => placeIn(order, a) - placeIn(order, b) || names.indexOf(a.name) - names.indexOf(b.name)),
  );
  const place = new Map(columns.flatMap((column) => column.map((item, index): [Item, number] => [item, (index + 0.5) / column.length])));
  const at = (item: Item): number => place.get(item) ?? 0;
  const settle = (column: Item[], wanted: (item: Item) => number): void => {
    column.sort((a, b) => placeIn(order, a) - placeIn(order, b) || wanted(a) - wanted(b));
    column.forEach((item, index) => place.set(item, (index + 0.5) / column.length));
  };
  for (let round = 0; round < (keepOrder ? 0 : ROUNDS); round += 1) {
    columns.forEach((column) => settle(column, (item) => pull(item.in, ({ from }) => at(from), at(item))));
    columns.toReversed().forEach((column) => settle(column, (item) => pull(item.out, ({ to }) => at(to), at(item))));
  }
  return columns;
}

// The px for one unit: the most at which every column fits, with room for the bands that are drawn thicker than their amount.
const scaleFor = (columns: readonly Item[][], height: number): number =>
  Math.min(
    ...columns.map((column) => {
      const bands = sum(column.map((item) => Math.max(item.in.length, item.out.length)));
      const room = height - NODE_GAP * (column.length - 1) - bands * THINNEST;
      return Math.max(0, room) / sum(column.map(sizeOf));
    }),
  );

const slotAt = (index: number): Slot => (index < SERIES_COLORS ? index + 1 : 'other');

// An item that is in several stages has one color in all of them. Without such items each stage has one color.
function colorsOf(items: readonly Item[]): (item: Item) => Slot {
  const names = [...new Set(items.map(({ name }) => name))];
  return names.length < items.length ? ({ name }) => slotAt(names.indexOf(name)) : ({ stage }) => slotAt(stage);
}

type Nodes = ReadonlyMap<Item, AlluvialNode>;

const topOf = (nodes: Nodes, item: Item): number => nodes.get(item)?.y ?? 0;

// The top of each link at one end of an item: one below the other, in the order of the items at their other end.
function stack(links: readonly Link[], other: (link: Link) => number, thickness: (link: Link) => number): (start: number) => [Link, number][] {
  return (start) => {
    let y = start;
    return links
      .toSorted((a, b) => other(a) - other(b))
      .map((link): [Link, number] => {
        const top = y;
        y += thickness(link);
        return [link, top];
      });
  };
}

function bandsOf(nodes: Nodes, thickness: (link: Link) => number): AlluvialBand[] {
  const entries = [...nodes].toSorted(([, a], [, b]) => a.stage - b.stage || a.y - b.y);
  const starts = entries.flatMap(([item, node]) => stack(item.out, ({ to }) => topOf(nodes, to), thickness)(node.y));
  const ends = new Map(entries.flatMap(([item, node]) => stack(item.in, ({ from }) => topOf(nodes, from), thickness)(node.y)));
  return starts.flatMap(([link, y0]) => {
    const [from, to] = [nodes.get(link.from), nodes.get(link.to)];
    return from && to ? [{ from, to, value: link.value, y0, y1: ends.get(link) ?? 0, thickness: thickness(link) }] : [];
  });
}

/** The places of all items and flows in a drawing of this height. */
export function layOut(flows: readonly Flow[], height: number, order: Order = []): AlluvialLayout {
  const items = itemsOf(flows);
  const colorOf = colorsOf(items);
  const columns = columnsOf(items, stagesAreGiven(flows), order);
  const scale = scaleFor(columns, height);
  const thickness = ({ value }: Link): number => Math.max(THINNEST, value * scale);
  const heightOf = (item: Item): number => Math.max(sum(item.in.map(thickness)), sum(item.out.map(thickness)));
  const nodes = new Map<Item, AlluvialNode>();
  for (const column of columns) {
    let y = (height - sum(column.map(heightOf)) - NODE_GAP * (column.length - 1)) / 2;
    for (const item of column) {
      const h = heightOf(item);
      nodes.set(item, { name: item.name, stage: item.stage, value: sizeOf(item), slot: colorOf(item), y, h });
      y += h + NODE_GAP;
    }
  }
  return { nodes: [...nodes.values()], bands: bandsOf(nodes, thickness), stages: columns.length };
}

/** The most items that one stage has. */
export function mostInAStage(flows: readonly Flow[]): number {
  const columns = columnsOf(itemsOf(flows), true, []);
  return Math.max(0, ...columns.map(({ length }) => length));
}

/** The outline of a band from x0 to x1. */
export function bandPath({ y0, y1, thickness }: AlluvialBand, [x0, x1]: readonly [number, number]): string {
  const middle = (x0 + x1) / 2;
  const [b0, b1] = [y0 + thickness, y1 + thickness];
  return `M${x0},${y0}C${middle},${y0} ${middle},${y1} ${x1},${y1}L${x1},${b1}C${middle},${b1} ${middle},${b0} ${x0},${b0}Z`;
}
