// Shared code for every chart component: scales, ticks, number formats, and the sizes the drawing is measured with. The base class of the charts
// is in chart.tsx. Each chart renders its own marks and styles them with its own stylesheet; the axis, tooltip, and data table use the
// chart-axis, chart-tooltip, and chart-data-table classes.
import { numberFormat } from './language/numbers';
import { textOf } from './language/language';
import type { Box } from './label-boxes';
import type { NumberFormat } from './setting-types';
import type { FieldValue, Printable } from './printable';
import { asReader } from './language/reader';
import type { Audience } from './language/reader';

// ---- scales and ticks ----------------------------------------------------------------------------------------------

// A series color is a slot number 1 to 8, or a severity level: 'severity-critical', 'severity-high', 'severity-medium', or 'severity-low'.
export const SEVERITY_COLORS: readonly string[] = ['severity-critical', 'severity-high', 'severity-medium', 'severity-low'];
export const isSeverity = (color: FieldValue): color is string => typeof color === 'string' && SEVERITY_COLORS.includes(color);
// The class suffix for a series color: "s3" for slot 3, "severity-high" for a severity level.
export const colorClass = (color: string | number): string => (isSeverity(color) ? color : `s${color}`);
// The class suffix for a legend swatch: "3" for slot 3, "severity-high" for a severity level.
export const swatchClass = (color: string | number): string => String(color);

// Clean tick values (1, 2, 2.5, or 5 times a power of 10) from min to max, about `count` of them, including 0 when the
// range crosses it.
export function niceTicks(min: number, max: number, count = 5): number[] {
  const top = min === max ? min + 1 : max;
  const raw = (top - min) / Math.max(1, count);
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? 10 * power;
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(top / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= end + step / 2; v += step) {
    ticks.push(Math.round(v / step) * step + 0);
  } // + 0 turns the -0 of a rounded step into 0
  return ticks;
}

// A linear scale from a domain to a range.
export function linearScale([d0, d1]: readonly [number, number], [r0, r1]: readonly [number, number]): (v: number) => number {
  return (v) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0);
}

export interface BandScale {
  band: number;
  mark: number;
  start: (i: number) => number;
  center: (i: number) => number;
}

export interface BandOptions {
  padding?: number;
  maxMark?: number;
}

// A band scale: one slot per category, with the slot start, slot width, and mark width capped at `maxMark`.
export function bandScale(count: number, [r0, r1]: readonly [number, number], { padding = 0.3, maxMark = 24 }: BandOptions = {}): BandScale {
  const band = (r1 - r0) / Math.max(1, count);
  const mark = Math.min(maxMark, band * (1 - padding));
  return { band, mark, start: (i) => r0 + i * band, center: (i) => r0 + i * band + band / 2 };
}

// ---- number formats ------------------------------------------------------------------------------------------------

export interface FormatOptions {
  format?: NumberFormat;
  compact?: boolean;
  unit?: string;
  digits?: number;
  // Whom the number is written for. English when none is given.
  reader?: Audience;
}

// The currency of a reader: the one of the page or the brand file, and else US dollars. The digits of its smaller unit are 2 for cents, 0 for yen.
const currencyOf = (reader: Audience): string => asReader(reader).formats.currency ?? 'USD';
const currencyDigits = (reader: Audience): number =>
  new Intl.NumberFormat('en', { style: 'currency', currency: currencyOf(reader) }).resolvedOptions().maximumFractionDigits ?? 2;

// The digits a small number shows, counted from its first digit that is not zero: 12.3, 1.25, 0.125.
const SMALL_NUMBER_DIGITS = 3;
// The most decimals a value shows.
const VALUE_DIGITS = 6;

// The decimals of a value when the chart names none. A value of 100 or more is written whole. A smaller one keeps its decimals, so 0.5 never
// reads 1. Dollars show their cents or none.
function valueDigits(value: number, format: NumberFormat, reader: Audience): number {
  const size = Math.abs(value);
  if (size >= 100 || Number.isInteger(value)) {
    return 0;
  }
  if (format === 'currency') {
    return currencyDigits(reader);
  }
  return Math.min(VALUE_DIGITS, SMALL_NUMBER_DIGITS - 1 - Math.floor(Math.log10(size)));
}

// The style of each format. A percent is written the way the language writes one: 87% in English, 87 % in French.
const STYLE: Readonly<Record<NumberFormat, Intl.NumberFormatOptions>> = {
  number: {},
  currency: { style: 'currency' },
  percent: { style: 'percent' },
};

// Formats a value for labels, tooltips, and tables. format: number, currency (the one of the page or the brand file, and else US dollars), or percent (the value is
// already in percent). compact uses 12.4K and $4.2M. unit is appended with a space.
export function formatValue(
  value: number | null | undefined,
  { format = 'number', compact = false, unit = '', digits, reader = 'en' }: FormatOptions = {},
): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return textOf(reader, 'noData');
  }
  const max = digits ?? (compact || format === 'percent' ? 1 : valueDigits(value, format, reader));
  // The minimum fraction digits are always given. Left out, the engine takes them from the style and the notation, and engines of different
  // ages differ for a compact currency ($20.0K or $20K). Dollars in standard notation show their cents up to `max` ($5.0 with 1 digit, $5.00
  // with 2). Every other text shows only the digits it has, so a compact figure reads $20K and 4.2M.
  const min = format === 'currency' && !compact ? Math.min(currencyDigits(reader), max) : 0;
  const opts: Intl.NumberFormatOptions = { minimumFractionDigits: min, maximumFractionDigits: max, notation: compact ? 'compact' : 'standard' };
  const money = format === 'currency' ? { currency: currencyOf(reader) } : {};
  const out = numberFormat(reader, { ...opts, ...STYLE[format], ...money }).format(format === 'percent' ? value / 100 : value);
  return unit ? `${out} ${unit}` : out;
}

// The size of the unit a compact text counts in: 1,000 for 12.4K, 1,000,000 for 4.2M.
const compactUnit = (v: number): number => [1e12, 1e9, 1e6, 1e3].find((unit) => Math.abs(v) >= unit) ?? 1;

// The most decimals a tick label shows.
const TICK_DIGITS = 6;

// The fewest decimals that write every tick as the value it stands at, so no two ticks share a label.
function tickDigits(ticks: readonly number[], compact: boolean): number {
  const shown = ticks.map((t) => (compact ? t / compactUnit(t) : t));
  let digits = 0;
  while (digits < TICK_DIGITS && shown.some((v) => Math.abs(v - Number(v.toFixed(digits))) > 1e-9)) {
    digits += 1;
  }
  return digits;
}

// Tick labels share one style per axis: compact when the axis reaches 10,000. Dollars with cents show both digits of the cents.
export const tickFormat = (ticks: readonly number[], opts: FormatOptions = {}): ((v: number) => string) => {
  const compact = Math.max(...ticks.map((t) => Math.abs(t))) >= 10000;
  const needed = tickDigits(ticks, compact);
  const digits = opts.format === 'currency' && !compact && needed > 0 ? Math.max(currencyDigits(opts.reader ?? 'en'), needed) : needed;
  return (v) => formatValue(v, { ...opts, compact, digits });
};

// Splits a category label into at most 2 lines that fit `chars` characters each, with an ellipsis when it is longer.
export function wrapLabel(text: Printable, chars: number, maxLines = 2): string[] {
  const words = String(text).split(/\s+/);
  const lines = [''];
  for (const w of words) {
    const line = lines[lines.length - 1] ?? '';
    if (!line) {
      lines[lines.length - 1] = w;
    } else if (`${line} ${w}`.length <= chars) {
      lines[lines.length - 1] = `${line} ${w}`;
    } else if (lines.length < maxLines) {
      lines.push(w);
    } else {
      lines[maxLines - 1] = `${lines[maxLines - 1]}...`;
      break;
    }
  }
  return lines.map((l) => (l.length > chars + 3 ? `${l.slice(0, chars - 1)}...` : l));
}

// Average glyph width of the chart label type, as a share of its font size, for measuring before drawing.
export const GLYPH = 0.56;

// The value label (the end label of a line, the value of a bar) is 14 px semibold, wider than the tick and category labels, so it is measured with its own
// glyph width.
export const VALUE_FONT = 14;
export const VALUE_GLYPH = 0.62;

export interface BarPathOptions {
  horizontal?: boolean;
  down?: boolean;
  radius?: number;
}

// The path of a bar with a 4 px rounded data end and a square baseline. Vertical bars grow up from the baseline at
// y + h, or down from the baseline at y when `down` is set (negative values). Horizontal bars grow right from x, or left from x + w when `down` is set.
export function barPath(x: number, y: number, w: number, h: number, { horizontal = false, down = false, radius = 4 }: BarPathOptions = {}): string {
  if (horizontal) {
    const r = Math.min(radius, h / 2, Math.abs(w));
    if (w <= 0) {
      return '';
    }
    if (down) {
      return `M${x + w},${y}H${x + r}Q${x},${y} ${x},${y + r}V${y + h - r}Q${x},${y + h} ${x + r},${y + h}H${x + w}Z`;
    }
    return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
  }
  const r = Math.min(radius, w / 2, Math.abs(h));
  if (h <= 0) {
    return '';
  }
  if (down) {
    return `M${x},${y}V${y + h - r}Q${x},${y + h} ${x + r},${y + h}H${x + w - r}Q${x + w},${y + h} ${x + w},${y + h - r}V${y}Z`;
  }
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}

/** The box of a bar that stands on the base line at y `zero` and ends at y `end`: `center` is the middle of its width, `mark`. */
export function barBox({ center, mark, zero, end }: { center: number; mark: number; zero: number; end: number }): Box {
  return { x0: center - mark / 2, y0: Math.min(zero, end), x1: center + mark / 2, y1: Math.max(zero, end) };
}

// ---- what the base class needs -------------------------------------------------------------------------------------

// A formatted number in any language: 1,234 or -5.2 or $4.2M or 12.4K or 87% or 12 ms or 1,2 mil. It may start with a sign or a currency
// symbol, its figures may be any digits with the marks that group them, and what follows the figures holds no digit. A date such as 10/30/2026
// is not one.
const NUMBER_CELL = /^[^\p{L}\p{Nd}]{0,3}\p{Nd}[\p{Nd}.,'\u00a0\u202f\u066b\u066c]*[^\p{Nd}]*$/u;

/** Whether a table cell holds one formatted number, or the words for no data. */
export const isNumberCell = (cell: string, noData: string): boolean => cell === noData || NUMBER_CELL.test(cell);

export const HEIGHTS: { readonly [size: string]: number | undefined; readonly md: number } = { sm: 200, md: 280, lg: 360 };

// ---- types the charts share ----------------------------------------------------------------------------------------

// One row of the data of a chart: a name or a day (`2026-10-14`), with one value, or with a value for each series by its key.
export interface ChartRow {
  label?: string;
  value?: number | null;
  values?: Readonly<Record<string, number | null | undefined>>;
  [field: string]: FieldValue;
}

const isRow = (value: FieldValue): value is ChartRow =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date);
/** The rows inside a row, at any depth of the data. */
export const childrenOf = ({ children }: ChartRow): ChartRow[] => (Array.isArray(children) ? children.filter(isRow) : []);

/** The value that became the active reading: its place in the order of reading, its label in the data, and its value, or its values by series. */
export interface ChartFocus {
  index: number;
  label: string;
  value?: number | null;
  series?: string;
  values?: ChartRow['values'];
}

// One readable value of a chart, in reading order.
export interface ChartPoint {
  label: string;
  value?: number | null;
  series?: string;
  // The label as the data has it, when the reader sees another text, such as a date in words.
  at?: string;
  // The key of the series that the value belongs to, and the values of every series when one reading holds them all.
  key?: string;
  values?: ChartRow['values'];
}

// The reading of the active point: the text of its value and its label.
export interface ChartReading {
  value: string;
  label: string;
}
