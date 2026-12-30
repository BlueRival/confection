import { GLYPH } from '../../../shared/chart.helpers';
import type { Box } from '../../../shared/label-boxes';
import { AXIS_GLYPH, labelBox, time, todayString, wrapOrCut } from '../../../shared/chart-parts/chart-parts';
import { endOf } from './gantt-chart.helpers';
import type { GanttPeriod, GanttStatus, GanttTask } from './gantt-chart.types';
import type { Lane, LaneBar, LaneBlock, LaneItem, LaneLayout, LanePeriods, LaneRows, LaneWords } from './gantt-chart.lanes.types';
export const FONT = 13;
export const HEADER = 64;
// The height of a bar: a name of two lines, a status under it, and room above and below.
const BAR = 62;
export const PAD = 8;
const COMPACT = 560;
const COMPACT_ROW = 56;
export const COMPACT_LANE = 32;
// Each status and the key of its word in the language table.
export const STATUS: Readonly<Record<GanttStatus, string>> = {
  planned: 'planned',
  'in-progress': 'inProgress',
  done: 'done',
};
// The line height of the names of the bars, in px.
export const NAME_LINE = 16;
// The width of a status word set after a name, per character, in px.
const STATUS_CHAR = 7.2;

// How many periods make a year.
export const PER: Readonly<Record<GanttPeriod, number>> = { quarter: 4, month: 12 };

// A period as a number: the periods of a year times the year, plus the place of the period in its year. With quarters, a day of the last
// quarter of 2026 is 2026 * 4 + 3.
export const periodOf = (date: string, per: number): number => {
  const d = new Date(time(date));
  return d.getUTCFullYear() * per + Math.floor((d.getUTCMonth() * per) / 12);
};
// The first day of a period, as a time.
export const periodStart = (p: number, per: number): number => Date.UTC(Math.floor(p / per), ((p % per) * 12) / per, 1);
export const yearOfPeriod = (p: number, per: number): number => Math.floor(p / per);

// The bars the chart draws: the tasks in a lane of the chart, each from the period of its start to the period of its end. The drawing, the
// readings and the table all take them from here.
export const laneItems = (lanes: readonly Lane[], tasks: readonly GanttTask[], per: number): LaneItem[] =>
  tasks.flatMap((task) =>
    lanes.some((l) => l.key === task.series)
      ? [{ task, lane: task.series ?? '', from: periodOf(task.start, per), to: periodOf(endOf(task), per) }]
      : [],
  );
// The status a task is drawn with: one that is not known is planned.
export const statusOf = (task: GanttTask): GanttStatus => (task.status && Object.hasOwn(STATUS, task.status) ? task.status : 'planned');

// The bars in reading order: by lane, then by start.
export function orderedOf(lanes: readonly Lane[], items: readonly LaneItem[]): LaneItem[] {
  return [...items].toSorted(
    (a, b) => lanes.findIndex((l) => l.key === a.lane) - lanes.findIndex((l) => l.key === b.lane) || a.from - b.from || a.to - b.to,
  );
}

// The lane rows: the bars of each lane, placed on the first sub-row where they do not overlap.
export function laneRowsOf(lanes: readonly Lane[], ordered: readonly LaneItem[]): LaneRows[] {
  return lanes
    .map((lane) => {
      const rows: LaneRows['rows'] = [];
      for (const item of ordered.filter((i) => i.lane === lane.key)) {
        const s = item.from;
        const row = rows.find((r) => r.end < s);
        if (row) {
          row.items.push(item);
          row.end = item.to;
        } else {
          rows.push({ items: [item], end: item.to });
        }
      }
      return { lane, rows };
    })
    .filter((l) => l.rows.length);
}

// The first and last period shown: the ones of the dates `from` and `to`, or else of the earliest start and the latest end.
export function rangeOf(items: readonly LaneItem[], limits: { readonly from: string; readonly to: string }, per: number): [number, number] {
  const all = items.flatMap((i) => [i.from, i.to]);
  return [limits.from ? periodOf(limits.from, per) : Math.min(...all), limits.to ? periodOf(limits.to, per) : Math.max(...all)];
}

// The lines of the name of a bar in a compact chart `w` px wide: 2 at most, in the room its status `word` leaves, so a name is cut only after 2 lines.
export function compactName(item: LaneItem, w: number, word: string): string[] {
  const room = w - 24 - word.length * STATUS_CHAR;
  return wrapOrCut(item.task.label, Math.max(6, Math.floor(room / (FONT * GLYPH))), 2);
}

// The height of the row of a bar in a compact chart: the bar, the status, and the lines of the name.
export const compactRow = (item: LaneItem, w: number, word: string): number => COMPACT_ROW + (compactName(item, w, word).length - 1) * NAME_LINE;

// What every lane and bar is laid out with: the width, whether the chart is compact, the width of the lane names, and the status words.
interface Frame {
  readonly w: number;
  readonly compact: boolean;
  readonly laneW: number;
  readonly words: LaneWords;
}

// The lanes laid out from the top of the first one (HEADER), and the bottom of the last.
function blocksOf(laneRows: readonly LaneRows[], { w, compact, laneW, words }: Frame): { blocks: LaneBlock[]; top: number } {
  let top = HEADER;
  const blocks = laneRows.map(({ lane, rows }): LaneBlock => {
    const laneTop = top;
    const items: LaneBlock['items'] = [];
    if (compact) {
      top += COMPACT_LANE;
      for (const item of rows.flatMap((r) => r.items)) {
        const rowH = compactRow(item, w, words[statusOf(item.task)]);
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
  item: LaneItem,
  at: { readonly y: number; readonly rowH: number; readonly i: number },
  ctx: Frame & { readonly x: (p: number) => number },
): LaneBar {
  const { y, rowH, i } = at;
  const status = statusOf(item.task);
  const word = ctx.words[status];
  const boxX = ctx.x(item.from) + 2;
  const bw = ctx.x(item.to + 1) - ctx.x(item.from) - 4;
  const by = ctx.compact ? y + rowH - 26 : y;
  const bh = ctx.compact ? 18 : rowH;
  const avail = bw - 40;
  const lines = ctx.compact ? compactName(item, ctx.w, word) : wrapOrCut(item.task.label, Math.max(6, Math.floor(avail / (FONT * GLYPH))), 2);
  const showStatus = !ctx.compact && avail >= 90;
  // In a bar, the name and the status word are centered as one block of text.
  const blockH = lines.length * NAME_LINE + (showStatus ? 18 : 0);
  return { item, boxX, bw, by, bh, y, i, status, word, lines, showStatus, textTop: by + (bh - blockH) / 2 + 8 };
}

// The drawing `w` px wide over the periods of `range`, with the status `words`: the lanes, the bars, and the scale of the periods. The pointer and the height read it as well, so the one place decides every size.
export function layoutOf(
  lanes: readonly Lane[],
  items: readonly LaneItem[],
  view: { readonly range: readonly [number, number]; readonly w: number; readonly words: LaneWords; readonly periods: LanePeriods },
): LaneLayout {
  const { range, w, words, periods } = view;
  const compact = w < COMPACT;
  const [p0, p1] = range;
  const count = p1 - p0 + 1;
  const laneW = compact ? 0 : Math.max(110, Math.min(160, Math.round(w * 0.16)));
  const x0 = compact ? 4 : laneW + 8;
  const x1 = w - 4;
  const colW = (x1 - x0) / count;
  const x = (p: number): number => x0 + (p - p0) * colW;
  const ordered = orderedOf(lanes, items);
  const frame = { w, compact, laneW, words };
  const { blocks, top } = blocksOf(laneRowsOf(lanes, ordered), frame);
  const bars = blocks.flatMap((b) => b.items.map(({ item, y, h: rowH }) => placeBar(item, { y, rowH, i: ordered.indexOf(item) }, { ...frame, x })));
  return { ...periods, w, compact, p0, count, x0, x1, colW, x, blocks, bars, bottom: top + 4 };
}

// Today inside the range, as a share of its period, or null when it is outside.
export function todayX(today: string, layout: LaneLayout): number | null {
  const date = today || todayString();
  const p = periodOf(date, layout.per);
  if (p < layout.p0 || p > layout.p0 + layout.count - 1) {
    return null;
  }
  const start = periodStart(p, layout.per);
  return layout.x(p + (time(date) - start) / (periodStart(p + 1, layout.per) - start));
}

// A year is written at the first period of the drawing and at the first period of each year.
export const startsYear = (p: number, n: number, per: number): boolean => p % per === 0 || n === 0;

// The boxes of every text of the drawing, so the Today line stops short of each of them.
const at = (text: string, tx: number, ty: number, anchor: 'start' | 'middle' | 'end' = 'start', dy = 0): Box =>
  labelBox({ x: tx, y: ty + dy, text, size: FONT, glyph: AXIS_GLYPH, anchor });

export function textBoxes(layout: LaneLayout): Box[] {
  const { compact, w, x, p0, count, colW, per } = layout;
  const laneBoxes = layout.blocks.flatMap((b) =>
    b.laneLines.map((line, n) =>
      compact ? at(line, 8, b.laneTop + (COMPACT_LANE - 2) / 2, 'start', 0.32 * FONT) : at(line, 0, b.laneTop + PAD + 18 + n * 17),
    ),
  );
  const headerBoxes = Array.from({ length: count }, (_, n) => [
    ...(startsYear(p0 + n, n, per) ? [at(String(yearOfPeriod(p0 + n, per)), x(p0 + n) + 4, 36)] : []),
    at(layout.short(p0 + n), x(p0 + n) + colW / 2, 52, 'middle'),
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
