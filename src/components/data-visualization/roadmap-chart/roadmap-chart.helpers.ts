import { GLYPH } from '../../../shared/chart.helpers';
import type { Box } from '../../../shared/label-boxes';
import { AXIS_GLYPH, labelBox, time, todayString, wrapOrCut } from '../../../shared/chart-parts/chart-parts';
import type {
  RoadmapBar,
  RoadmapBlock,
  RoadmapInitiative,
  RoadmapLane,
  RoadmapLaneRows,
  RoadmapLayout,
  RoadmapStatus,
  RoadmapWords,
} from './roadmap-chart.types';

export const FONT = 13;
export const HEADER = 64;
const BAR = 56;
export const PAD = 8;
const COMPACT = 560;
const COMPACT_ROW = 56;
export const COMPACT_LANE = 32;
// Each status and the key of its word in the language table.
export const STATUS: Readonly<Record<RoadmapStatus, string>> = {
  planned: 'planned',
  'in-progress': 'inProgress',
  done: 'done',
};
// The line height of the names of initiatives, in px.
export const NAME_LINE = 16;
// The width of a status word set after a name, per character, in px.
const STATUS_CHAR = 7.2;

// A quarter as a number: 2026-Q4 is 2026 * 4 + 3.
export const quarter = (text: string): number => {
  const [y = Number.NaN, q = Number.NaN] = String(text).split('-Q').map(Number);
  return y * 4 + (q - 1);
};
export const quarterLabel = (n: number): string => `Q${(n % 4) + 1} ${Math.floor(n / 4)}`;

// The initiatives the chart draws: the ones in a lane of the chart. The drawing, the readings, the table, and the counts of a summary all take them from here.
export const drawnInitiatives = (
  lanes: readonly RoadmapLane[] | null | undefined,
  initiatives: readonly RoadmapInitiative[] | null | undefined,
): RoadmapInitiative[] => (initiatives ?? []).filter((i) => (lanes ?? []).some((l) => l.key === i.lane));
// The status an initiative is drawn with: one that is not known is planned.
export const statusOf = (item: RoadmapInitiative): RoadmapStatus => (item.status && Object.hasOwn(STATUS, item.status) ? item.status : 'planned');
// How many of the drawn initiatives have each status, as { done, 'in-progress', planned }.
export const roadmapCounts = (
  lanes: readonly RoadmapLane[] | null | undefined,
  initiatives: readonly RoadmapInitiative[] | null | undefined,
): Record<string, number> => {
  const counts: Record<string, number> = { done: 0, 'in-progress': 0, planned: 0 };
  for (const item of drawnInitiatives(lanes, initiatives)) {
    counts[statusOf(item)] = (counts[statusOf(item)] ?? 0) + 1;
  }
  return counts;
};

// Initiatives in reading order: by lane, then by start.
export function orderedOf(lanes: readonly RoadmapLane[], initiatives: readonly RoadmapInitiative[]): RoadmapInitiative[] {
  return [...drawnInitiatives(lanes, initiatives)].toSorted(
    (a, b) =>
      lanes.findIndex((l) => l.key === a.lane) - lanes.findIndex((l) => l.key === b.lane) ||
      quarter(a.start) - quarter(b.start) ||
      quarter(a.end) - quarter(b.end),
  );
}

// The lane rows: each lane's initiatives placed on the first sub-row where they do not overlap.
export function laneRowsOf(lanes: readonly RoadmapLane[], ordered: readonly RoadmapInitiative[]): RoadmapLaneRows[] {
  return lanes
    .map((lane) => {
      const rows: RoadmapLaneRows['rows'] = [];
      for (const item of ordered.filter((i) => i.lane === lane.key)) {
        const s = quarter(item.start);
        const row = rows.find((r) => r.end < s);
        if (row) {
          row.items.push(item);
          row.end = quarter(item.end);
        } else {
          rows.push({ items: [item], end: quarter(item.end) });
        }
      }
      return { lane, rows };
    })
    .filter((l) => l.rows.length);
}

// The first and last quarter shown.
export function rangeOf(initiatives: readonly RoadmapInitiative[], from: string, to: string): [number, number] {
  const all = initiatives.flatMap((i) => [quarter(i.start), quarter(i.end)]);
  return [from ? quarter(from) : Math.min(...all), to ? quarter(to) : Math.max(...all)];
}

// The lines of the name of an initiative in a compact chart `w` px wide: 2 at most, in the room its status `word` leaves, so a name is cut only after 2 lines.
export function compactName(item: RoadmapInitiative, w: number, word: string): string[] {
  const room = w - 24 - word.length * STATUS_CHAR;
  return wrapOrCut(item.label, Math.max(6, Math.floor(room / (FONT * GLYPH))), 2);
}

// The height of the row of an initiative in a compact chart: the bar, the status, and the lines of the name.
export const compactRow = (item: RoadmapInitiative, w: number, word: string): number =>
  COMPACT_ROW + (compactName(item, w, word).length - 1) * NAME_LINE;

// What every lane and bar is laid out with: the width, whether the chart is compact, the width of the lane names, and the status words.
interface Frame {
  readonly w: number;
  readonly compact: boolean;
  readonly laneW: number;
  readonly words: RoadmapWords;
}

// The lanes laid out from the top of the first one (HEADER), and the bottom of the last.
function blocksOf(laneRows: readonly RoadmapLaneRows[], { w, compact, laneW, words }: Frame): { blocks: RoadmapBlock[]; top: number } {
  let top = HEADER;
  const blocks = laneRows.map(({ lane, rows }): RoadmapBlock => {
    const laneTop = top;
    const items: RoadmapBlock['items'] = [];
    if (compact) {
      top += COMPACT_LANE;
      for (const item of rows.flatMap((r) => r.items)) {
        const rowH = compactRow(item, w, words[statusOf(item)]);
        items.push({ item, y: top, h: rowH });
        top += rowH;
      }
    } else {
      top += PAD;
      for (const r of rows) {
        for (const item of r.items) {
          items.push({ item, y: top, h: BAR });
        }
        top += BAR + PAD;
      }
      top += 4;
    }
    return {
      lane,
      laneTop,
      laneBottom: top,
      items,
      laneLines: compact ? [lane.label] : wrapOrCut(lane.label, Math.floor(laneW / (FONT * AXIS_GLYPH)), 2),
    };
  });
  return { blocks, top };
}

// One bar placed in its row.
function placeBar(
  item: RoadmapInitiative,
  at: { readonly y: number; readonly rowH: number; readonly i: number },
  ctx: Frame & { readonly x: (q: number) => number },
): RoadmapBar {
  const { y, rowH, i } = at;
  const status = statusOf(item);
  const word = ctx.words[status];
  const boxX = ctx.x(quarter(item.start)) + 2;
  const bw = ctx.x(quarter(item.end) + 1) - ctx.x(quarter(item.start)) - 4;
  const by = ctx.compact ? y + rowH - 26 : y;
  const bh = ctx.compact ? 18 : rowH;
  const avail = bw - 40;
  const lines = ctx.compact ? compactName(item, ctx.w, word) : wrapOrCut(item.label, Math.max(6, Math.floor(avail / (FONT * GLYPH))), 2);
  const showStatus = !ctx.compact && avail >= 90;
  // In a bar, the name and the status word are centered as one block of text.
  const blockH = lines.length * NAME_LINE + (showStatus ? 18 : 0);
  return { item, boxX, bw, by, bh, y, i, status, word, lines, showStatus, textTop: by + (bh - blockH) / 2 + 8 };
}

// The drawing `w` px wide over the quarters of `range`, with the status `words`: the lanes, the bars, and the scale of the quarters. The pointer and the height read it as well, so the one place decides every size.
export function layoutOf(
  lanes: readonly RoadmapLane[],
  initiatives: readonly RoadmapInitiative[],
  view: { readonly range: readonly [number, number]; readonly w: number; readonly words: RoadmapWords },
): RoadmapLayout {
  const { range, w, words } = view;
  const compact = w < COMPACT;
  const [q0, q1] = range;
  const count = q1 - q0 + 1;
  const laneW = compact ? 0 : Math.max(110, Math.min(160, Math.round(w * 0.16)));
  const x0 = compact ? 4 : laneW + 8;
  const x1 = w - 4;
  const colW = (x1 - x0) / count;
  const x = (q: number): number => x0 + (q - q0) * colW;
  const ordered = orderedOf(lanes, initiatives);
  const frame = { w, compact, laneW, words };
  const { blocks, top } = blocksOf(laneRowsOf(lanes, ordered), frame);
  const bars = blocks.flatMap((b) => b.items.map(({ item, y, h: rowH }) => placeBar(item, { y, rowH, i: ordered.indexOf(item) }, { ...frame, x })));
  return { w, compact, q0, count, x0, x1, colW, x, blocks, bars, bottom: top + 4 };
}

// Today inside the range, as a share of its quarter, or null when it is outside.
export function todayX(today: string, layout: RoadmapLayout): number | null {
  const t = time(today || todayString());
  const d = new Date(t);
  const tq = d.getUTCFullYear() * 4 + Math.floor(d.getUTCMonth() / 3);
  const qStart = Date.UTC(d.getUTCFullYear(), Math.floor(d.getUTCMonth() / 3) * 3, 1);
  const qEnd = Date.UTC(d.getUTCFullYear(), Math.floor(d.getUTCMonth() / 3) * 3 + 3, 1);
  if (tq < layout.q0 || tq > layout.q0 + layout.count - 1) {
    return null;
  }
  return layout.x(tq + (t - qStart) / (qEnd - qStart));
}

// The year and quarter labels of the header: a year is written at the first quarter and at each January.
export const isYearQuarter = (q: number, n: number): boolean => q % 4 === 0 || n === 0;

// The boxes of every text of the drawing, so the Today line stops short of each of them.
export function textBoxes(layout: RoadmapLayout): Box[] {
  const { compact, w, x, q0, count, colW } = layout;
  const at = (text: string, tx: number, ty: number, anchor: 'start' | 'middle' | 'end' = 'start', dy = 0): Box =>
    labelBox({ x: tx, y: ty + dy, text, size: FONT, glyph: AXIS_GLYPH, anchor });
  const laneBoxes = layout.blocks.flatMap((b) =>
    b.laneLines.map((line, n) =>
      compact ? at(line, 8, b.laneTop + (COMPACT_LANE - 2) / 2, 'start', 0.32 * FONT) : at(line, 0, b.laneTop + PAD + 18 + n * 17),
    ),
  );
  const headerBoxes = Array.from({ length: count }, (_, n) => [
    ...(isYearQuarter(q0 + n, n) ? [at(String(Math.floor((q0 + n) / 4)), x(q0 + n) + 4, 36)] : []),
    at(`Q${((q0 + n) % 4) + 1}`, x(q0 + n) + colW / 2, 52, 'middle'),
  ]).flat();
  const barBoxes = layout.bars.flatMap(({ lines, showStatus, word, boxX, textTop, y }) => {
    return compact
      ? [...lines.map((line, n) => at(line, 8, y + 18 + n * NAME_LINE)), at(word, w - 8, y + 18, 'end')]
      : [
          ...lines.map((line, n) => at(line, boxX + 34, textTop + n * NAME_LINE, 'start', 0.32 * FONT)),
          ...(showStatus ? [at(word, boxX + 34, textTop + lines.length * NAME_LINE + 2, 'start', 0.32 * FONT)] : []),
        ];
  });
  return [...laneBoxes, ...headerBoxes, ...barBoxes];
}
