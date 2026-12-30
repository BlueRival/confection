import type { TextKey } from '../../../shared/language/english';
import type { ChartRow } from '../../../shared/chart.helpers';
import { written } from '../../../shared/printable';
import type { StripStatus, StripStep } from '../../../shared/setting-types';
import { DAY, MINUTE, isShorter, momentOf } from './status-strip.time';
import type { Span, StripBlock, StripLayout, StripRange } from './status-strip.types';

export const GAP = 2;
const PITCH = 8;
const TALL = { gutter: 0, block: 36, stride: 66 };
const DENSE = { block: 14, stride: 18 };
// A strip of more rows than this is dense.
const TALL_ROWS = 4;
const CHARACTER = 7;

interface StatusLook {
  // A key of the language table.
  readonly label: TextKey;
  // The top and the bottom of a block, as shares of the height of the strip. The shape carries the status where color does not.
  readonly top: number;
  readonly bottom: number;
}
const WHOLE = { top: 0, bottom: 1 };

/** The statuses, from the mildest to the worst: a block that several of them touch shows the worst one. */
export const STATUS: ReadonlyMap<string, StatusLook> = new Map([
  ['operational', { label: 'operational', ...WHOLE }],
  ['nodata', { label: 'noData', ...WHOLE }],
  ['maintenance', { label: 'maintenance', top: 0.3, bottom: 0.7 }],
  ['degraded', { label: 'degraded', top: 0.25, bottom: 1 }],
  ['partial', { label: 'partialOutage', top: 0.5, bottom: 1 }],
  ['outage', { label: 'outage', top: 0.75, bottom: 1 }],
]);
const RANK = [...STATUS.keys()];

/** The statuses in the order of the legend, when the page names none. */
export const ALL_STATUSES: readonly StripStatus[] = ['operational', 'degraded', 'partial', 'outage', 'maintenance'];

const byRank = (a: StripRange, b: StripRange): number => RANK.indexOf(b.status) - RANK.indexOf(a.status) || a.from - b.from;

const textOfField = (value: ChartRow[string]): string => (typeof value === 'string' ? value : '');

function rangeOf(row: ChartRow, end: number): StripRange {
  const { start, end: until, status, note } = row;
  const ongoing = until === undefined || until === null || until === '';
  const known = textOfField(status);
  return {
    from: momentOf(textOfField(start), 'start'),
    to: ongoing ? end : momentOf(textOfField(until), 'end'),
    status: STATUS.has(known) ? known : 'nodata',
    note: note === undefined || note === null ? '' : written(note),
    ongoing,
  };
}

/** The ranges of the data that can be drawn, in the order of time: those with a start before their end, and with a status that the page uses. */
export const rangesOf = (data: readonly ChartRow[], end: number, uses: readonly string[]): StripRange[] =>
  data
    .map((row) => rangeOf(row, end))
    .filter(({ from, to, status }) => from < to && (status === 'nodata' || uses.includes(status)))
    .toSorted((a, b) => a.from - b.from);

/** The period of the strip: from `start` to `end`, or without one of them from the first range to the last. None when there is no such period. */
export function periodOf(start: string, end: string, data: readonly ChartRow[]): Span | null {
  const starts = data.map((row) => momentOf(textOfField(row['start']), 'start')).filter(Number.isFinite);
  const ends = data.map((row) => momentOf(textOfField(row['end']), 'end')).filter(Number.isFinite);
  const from = start ? momentOf(start, 'start') : starts.reduce((a, b) => Math.min(a, b), Infinity);
  const to = end ? momentOf(end, 'end') : ends.reduce((a, b) => Math.max(a, b), -Infinity);
  return Number.isFinite(from) && Number.isFinite(to) && to - from >= MINUTE ? { from, to } : null;
}

export const touching = (ranges: readonly StripRange[], { from, to }: Span): StripRange[] =>
  ranges.filter((range) => range.from < to && range.to > from);

/** Each span as a block, with the ranges that touch it. A block that no range touches is operational. */
export const blocksOf = (spans: readonly Span[], ranges: readonly StripRange[]): StripBlock[] =>
  spans.map((span) => {
    const inside = touching(ranges, span).toSorted(byRank);
    return { ...span, ranges: inside, status: inside[0]?.status ?? 'operational' };
  });

// Rows that end where a person expects it: 60 minutes, 24 hours, 12 months, or an even part of them.
const WHOLE_ROWS: Readonly<Partial<Record<StripStep, readonly number[]>>> = {
  minute: [60, 30, 20, 15, 10],
  hour: [24, 12, 8, 6],
  month: [12, 6, 4],
};

// The most blocks in a row that keep them 8 px apart or more, as a whole row where the step has one, and otherwise as rows of one length.
function perRowOf(n: number, width: number, step: StripStep): number {
  const most = Math.max(1, Math.floor(width / PITCH));
  if (n <= most) {
    return n;
  }
  return WHOLE_ROWS[step]?.find((count) => count <= most) ?? Math.ceil(n / Math.ceil(n / most));
}

/** How `n` blocks wrap in a width. `longest` is the number of characters of the longest name of a row. */
export function layoutOf(n: number, width: number, step: StripStep, longest: number): StripLayout {
  // Before the width is known the strip is one row, the fewest it can have, so the plot area reserves that height from the first render.
  if (!width || n === 0) {
    return { perRow: Math.max(1, n), rows: 1, ...TALL };
  }
  const tall = perRowOf(n, width, step);
  if (Math.ceil(n / tall) <= TALL_ROWS) {
    return { perRow: tall, rows: Math.ceil(n / tall), ...TALL };
  }
  const gutter = Math.min(longest * CHARACTER + 8, width / 2);
  const dense = perRowOf(n, width - gutter, step);
  return { perRow: dense, rows: Math.ceil(n / dense), gutter, ...DENSE };
}

/** The outline of one block of a status: its corner is `x`, `y`, and it is `w` wide in a row that is `h` high. */
export function outline(status: string, x: number, y: number, [w, h]: readonly [number, number]): string {
  const { top, bottom } = STATUS.get(status) ?? WHOLE;
  // The outline of a block without data is a line, which stays inside the block.
  const inset = status === 'nodata' ? 0.5 : 0;
  const [left, up] = [x + inset, y + h * top + inset];
  const [width, height] = [w - 2 * inset, h * (bottom - top) - 2 * inset];
  const r = Math.min(2, width / 2, height / 2);
  const corner = (dx: number, dy: number): string => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return `M${left + r} ${up}h${width - 2 * r}${corner(r, r)}v${height - 2 * r}${corner(-r, r)}h${2 * r - width}${corner(-r, -r)}v${2 * r - height}${corner(r, -r)}z`;
}

/** The outline of the whole room of a block, behind a status that fills only a part of it, so that a short block is as easy to see as a tall one. */
export const room = (status: string, x: number, y: number, size: readonly [number, number]): string => {
  const { top, bottom } = STATUS.get(status) ?? WHOLE;
  return bottom - top < 1 ? outline('operational', x, y, size) : '';
};

/** Whether a block is inside one day, so its ranges need no name of the day. */
export const isInDay = ({ from, to }: Span, step: StripStep): boolean => !isShorter('day', step) && to - from <= DAY;
