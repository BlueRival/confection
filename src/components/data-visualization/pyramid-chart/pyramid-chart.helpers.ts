import { childrenOf } from '../../../shared/chart.helpers';
import type { ChartRow } from '../../../shared/chart.helpers';
import { SIDE_GAP, textWidth } from '../../../shared/chart-parts/chart-parts';
import type { AmountText, LevelTexts, Outline, PyramidLevel, PyramidPart, PyramidPlot, PyramidStop } from './pyramid-chart.types';

/** Half the line around a shape, which stands outside the outline. */
const LINE = 2;
/** The space that the eye sees between two levels, and between two parts of a level. */
const GAP = 4;
export const TOP = LINE;
export const TEXT_LINE = 17;
/** The space between a value and its share. */
export const SHARE_GAP = 5;
// The least height of a level whose parts have their texts on them.
const ROW = 46;
const ROW_GAP = 10;
// The widest base for a height, so a wide container does not flatten the pyramid. Texts on the shapes need more width.
const WIDEST = { whole: 1.3, split: 1.9 };
// A bold text is this much wider than a regular one.
const BOLD = 1.15;
const PAD = 10;

const numberOf = <Value>(value: Value): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);
const sizeOf = (value: number | null): number => Math.max(0, value ?? 0);
const sumOf = (values: readonly (number | null)[]): number => values.reduce<number>((sum, value) => sum + sizeOf(value), 0);

/** The levels of the chart from its data, in the order given, with their shares of the total. The value of a split level is the sum of its parts. */
export const pyramidLevels = (data: readonly ChartRow[] | null | undefined): PyramidLevel[] => {
  const rows = (data ?? []).map((row) => {
    const parts = childrenOf(row).map(({ label = '', value }) => ({ label, value: numberOf(value) }));
    const known = parts.filter(({ value }) => value !== null).map(({ value }) => value);
    const sum = known.length === 0 ? null : sumOf(known);
    return { label: row.label ?? '', value: parts.length === 0 ? numberOf(row.value) : sum, parts };
  });
  const total = sumOf(rows.map(({ value }) => value));
  const shared = ({ label, value }: Omit<PyramidPart, 'share'>): PyramidPart => ({
    label,
    value,
    share: value === null || value < 0 || total === 0 ? null : (value / total) * 100,
  });
  return rows.map((row) => ({ ...shared(row), parts: row.parts.map(shared) }));
};

/** Every level and every part in the order of reading: a level, then its parts. */
export const pyramidStops = (levels: readonly PyramidLevel[]): PyramidStop[] =>
  levels.flatMap(({ parts, ...whole }, level) => [
    { ...whole, level, part: -1 },
    ...parts.map((part, i) => ({ ...part, level, part: i, series: whole.label })),
  ]);

const widthOfAmount = ({ value, share }: AmountText): number => textWidth(value) + (share ? SHARE_GAP + textWidth(share) : 0);
const widest = (widths: readonly number[]): number => Math.max(0, ...widths);

// The width of the texts beside the pyramid, and the height of the tallest of them.
const sideOf = (texts: readonly LevelTexts[], inside: boolean): { width: number; tall: number } => ({
  width: widest(
    texts.flatMap((text) => [
      ...text.name.map((line) => textWidth(line) * BOLD),
      widthOfAmount(text),
      ...(inside ? [] : text.parts.map((part) => textWidth(part.label) + SHARE_GAP + widthOfAmount(part))),
    ]),
  ),
  tall: widest(texts.map(({ name, parts }) => (name.length + 1 + (inside ? 0 : parts.length)) * TEXT_LINE)),
});

const place = (texts: readonly LevelTexts[], [w, least]: readonly [number, number], inside: boolean): PyramidPlot => {
  const side = sideOf(texts, inside);
  const height = Math.max(least, TOP * 2 + texts.length * Math.max(ROW, side.tall + ROW_GAP));
  const split = inside && texts.some(({ parts }) => parts.length > 0);
  const base = Math.max(0, Math.min(w - side.width - SIDE_GAP * 2, height * (split ? WIDEST.split : WIDEST.whole)));
  const shift = Math.max(0, w - base - side.width - SIDE_GAP * 2) / 2;
  return { height, base, step: (height - TOP * 2 + GAP + LINE * 2) / Math.max(1, texts.length), inside, shift };
};

// Whether the texts of all parts have room on their shapes, at the height of their upper line.
const fits = (texts: readonly LevelTexts[], { base, step, height }: PyramidPlot): boolean =>
  texts.every(({ parts }, i) => {
    const wide = (base * (i * step + step / 2 - TEXT_LINE)) / height / Math.max(1, parts.length);
    return parts.every((part) => Math.max(textWidth(part.label) * BOLD, widthOfAmount(part)) + PAD <= wide);
  });

/** Where everything stands in a container of this width. The drawing is at least as tall as its size, and taller when its texts need it. */
export const pyramidPlot = (texts: readonly LevelTexts[], room: readonly [number, number]): PyramidPlot => {
  const plot = place(texts, room, true);
  return fits(texts, plot) ? plot : place(texts, room, false);
};

/**
 * The outline of the part `part` of `count` in the level `level`, or of the whole level with a count of 1. Levels have the same height, and the parts of a level the same
 * width. The border between two parts leans toward the top of the pyramid, so its space is measured across it: it looks as wide as the space between two levels.
 */
export const outlineOf = ({ base, step, height }: PyramidPlot, level: number, [part, count]: readonly [number, number]): Outline => {
  const [y0, y1] = [level * step, level * step + step - GAP - LINE * 2];
  const slope = base / (height - TOP * 2);
  const edge = (y: number, i: number): number => base / 2 + slope * y * (i / count - 0.5);
  const lean = slope * (part / count - 0.5);
  const nextLean = slope * ((part + 1) / count - 0.5);
  const start = part === 0 ? 0 : (GAP / 2 + LINE) * Math.hypot(1, lean);
  const end = part === count - 1 ? 0 : (GAP / 2 + LINE) * Math.hypot(1, nextLean);
  const across = (y: number): readonly [number, number] => {
    const [a, b] = [edge(y, part) + start, edge(y, part + 1) - end];
    // Near the top of the pyramid the space is wider than the parts, which then end in a point.
    return a <= b ? [a, b] : [(a + b) / 2, (a + b) / 2];
  };
  const [[a0, b0], [a1, b1]] = [across(y0), across(y1)];
  return { y0: y0 + TOP, y1: y1 + TOP, a0, b0, a1, b1 };
};
