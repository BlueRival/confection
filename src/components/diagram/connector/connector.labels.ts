// Places the labels of all connectors of a drawing together: each on its own line, clear of the other labels, the other lines and the boxes.
import type { Edges, Point } from './connector.route';

/** The label of one connector, with its step. */
export interface Tag {
  readonly path: readonly Point[];
  /** The width of the label and the step together, or 0 without both. */
  readonly width: number;
  /** Where the label lies beside the line, or above it on a line across: 1 for the right, -1 for the left, 0 for on the line. */
  readonly beside: 0 | 1 | -1;
}

/** Where the label of a connector is, and whether the line runs across the page there. */
export interface Spot extends Point {
  readonly across: boolean;
}

/** Half the height of a label, and how far a label beside a mark is from the line. */
export const [HALF, BESIDE] = [11, 26];
/** The room for an arrowhead and a piece of line at each end of a label. */
const ROOM = 16;
/** The parts of a piece of the line where a label can be, the best first. */
const PARTS = [0.5, 0.4, 0.6, 0.3, 0.7, 0.25, 0.75, 0.2, 0.8];
/** What it costs to be away from the middle, on a shorter piece, on a piece without room, on another line, on a box, and on another label. */
const [AWAY, SHORT, TIGHT, LINE, BOX, LABEL] = [60, 80, 200, 400, 600, 1000];

interface Piece {
  readonly start: Point;
  readonly end: Point;
  readonly across: boolean;
  readonly length: number;
  /** The length, where a piece across the page counts for more, because the text runs along it. */
  readonly weight: number;
}

const piecesOf = (path: readonly Point[]): Piece[] =>
  path.slice(1).map((end, index) => {
    const start = path[index] ?? end;
    const across = start.y === end.y;
    const length = Math.abs(end.x - start.x) + Math.abs(end.y - start.y);
    return { start, end, across, length, weight: length * (across ? 1.6 : 1) };
  });

/** The middle of the label for a spot on the line. */
export const labelCenter = ({ x, y, across }: Spot, { width, beside }: Pick<Tag, 'width' | 'beside'>): Point => ({
  x: x + (across ? 0 : beside * (BESIDE - HALF + width / 2)),
  y: y - (across ? Math.abs(beside) * BESIDE : 0),
});

const rectOf = (spot: Spot, tag: Tag): Edges => {
  const { x, y } = labelCenter(spot, tag);
  return { left: x - tag.width / 2, right: x + tag.width / 2, top: y - HALF, bottom: y + HALF };
};
const overlap = (a: Edges, b: Edges): boolean => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const edgesOf = ({ start, end }: Piece): Edges => ({
  left: Math.min(start.x, end.x) - 1,
  right: Math.max(start.x, end.x) + 1,
  top: Math.min(start.y, end.y) - 1,
  bottom: Math.max(start.y, end.y) + 1,
});
const count = (rect: Edges, others: readonly Edges[]): number => others.filter((other) => overlap(rect, other)).length;

/** What lies in the way of a label. */
interface Around {
  readonly lines: readonly Edges[];
  readonly boxes: readonly Edges[];
  readonly labels: readonly Edges[];
}

function bestSpot(tag: Tag, { lines, boxes, labels }: Around): Spot | undefined {
  const pieces = piecesOf(tag.path);
  const longest = Math.max(...pieces.map(({ weight }) => weight));
  const spots = pieces.flatMap((piece) => {
    const { start, end, across, length, weight } = piece;
    const isTight = length < (across ? tag.width : 2 * HALF) + 2 * ROOM;
    return PARTS.map((part) => {
      const spot = { x: start.x + (end.x - start.x) * part, y: start.y + (end.y - start.y) * part, across };
      const rect = rectOf(spot, tag);
      const plain = Math.abs(part - 0.5) * AWAY + (1 - weight / longest) * SHORT + (isTight ? TIGHT : 0);
      return { spot, cost: plain + LINE * count(rect, lines) + BOX * count(rect, boxes) + LABEL * count(rect, labels) };
    });
  });
  return spots.toSorted((a, b) => a.cost - b.cost)[0]?.spot;
}

/** The spot for the label of each connector, in their order. */
export function spotsOf(tags: readonly Tag[], boxes: readonly Edges[]): Spot[] {
  const lines = tags.map(({ path }) => piecesOf(path).map(edgesOf));
  const labels: Edges[] = [];
  return tags.map((tag, index) => {
    const spot = bestSpot(tag, { lines: lines.toSpliced(index, 1).flat(), boxes, labels }) ?? { x: 0, y: 0, across: true };
    if (tag.width > 0) {
      labels.push(rectOf(spot, tag));
    }
    return spot;
  });
}
