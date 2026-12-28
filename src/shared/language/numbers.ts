// Numbers as a reader writes and reads them, by the Intl formats of the browser, with the marks that the formats of the reader set.
import { asReader, localesOf } from './reader';
import type { Audience } from './reader';

/** What writes a number, as Intl.NumberFormat does. */
export type NumberWriter = Pick<Intl.NumberFormat, 'format'>;

// Making a format is slow and a chart writes hundreds of labels, so each format is made once per reader and options, and reused. A format
// holds no state between calls, so reusing one cannot change a text. Entries are never changed or removed.
const writers = new Map<string, NumberWriter>();
const marks = new Map<string, NumberMarks>();

// The marks in a number: the decimal mark, and the mark between groups of thousands.
interface NumberMarks {
  readonly decimal: string;
  readonly group: string;
}

// The marks of a reader. A reader who changes one mark to what the other one is gets another one there, so 1,234,5 is never written.
function marksOf(audience: Audience): NumberMarks {
  const reader = asReader(audience);
  let found = marks.get(reader.key);
  if (found === undefined) {
    const parts = new Intl.NumberFormat(localesOf(reader)).formatToParts(12345.6);
    const own = (type: 'decimal' | 'group', otherwise: string): string => parts.find((p) => p.type === type)?.value ?? otherwise;
    const decimal = reader.formats.decimal ?? own('decimal', '.');
    const group = reader.formats.thousands ?? own('group', ',');
    found = { decimal, group: group === decimal ? (decimal === ',' ? '.' : ',') : group };
    marks.set(reader.key, found);
  }
  return found;
}

/** The mark before the decimals of a number. */
export const decimalMark = (audience: Audience): string => marksOf(audience).decimal;

/** What writes numbers for a reader, with options. */
export function numberFormat(audience: Audience, options: Intl.NumberFormatOptions = {}): NumberWriter {
  const reader = asReader(audience);
  const key = `${reader.key}|${JSON.stringify(options)}`;
  let writer = writers.get(key);
  if (writer === undefined) {
    const format = new Intl.NumberFormat(localesOf(reader), options);
    const { decimal, thousands } = reader.formats;
    writer = decimal === undefined && thousands === undefined ? format : withMarks(format, marksOf(reader));
    writers.set(key, writer);
  }
  return writer;
}

const withMarks = (format: Intl.NumberFormat, { decimal, group }: NumberMarks): NumberWriter => ({
  format: (n) =>
    format
      .formatToParts(n)
      .map((p) => (p.type === 'decimal' ? decimal : p.type === 'group' ? group : p.value))
      .join(''),
});

/** The marks that set the direction of text. They sit between the parts of a date in some languages and are never typed. */
export const DIRECTION_MARKS = /[\u061c\u200e\u200f]/g;

// The value of every decimal digit the browser can write, in any numbering system: "\u0663" (Arabic three) is "3". Made once, on first use.
let digitValues: Map<string, string> | undefined;

function allDigits(): Map<string, string> {
  if (digitValues) {
    return digitValues;
  }
  const found = new Map<string, string>();
  for (const system of Intl.supportedValuesOf('numberingSystem')) {
    const written = [...new Intl.NumberFormat(`en-u-nu-${system}`, { useGrouping: false }).format(9876543210)];
    if (written.length === 10) {
      written.forEach((digit, i) => found.set(digit, String(9 - i)));
    }
  }
  digitValues = found;
  return found;
}

/** Text with the digits of any numbering system written as 0 to 9 and the direction marks taken out, so it can be read as a number or a
 * date. A reader may type the digits of their language even where the browser writes 0 to 9 for it, so every system is read. */
export function plainDigits(text: string): string {
  const values = allDigits();
  return text.replace(DIRECTION_MARKS, '').replace(/\p{Nd}/gu, (d) => values.get(d) ?? d);
}

const escaped = (mark: string): string => mark.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SPACE = '[\\s\\u00a0\\u202f]';

// The pattern of a number typed by a reader, and the patterns of its group mark and its decimal mark. A reader who groups with a space, or with nothing,
// takes any space; a point is read as the decimal mark where the reader does not group with one.
function numberPattern({ decimal, group }: NumberMarks): { whole: RegExp; group: RegExp; decimal: RegExp } {
  const g = group === '' || new RegExp(SPACE).test(group) ? SPACE : escaped(group);
  const d = decimal !== '.' && group !== '.' ? `(?:${escaped(decimal)}|\\.)` : escaped(decimal);
  return {
    whole: new RegExp(`^[-\\u2212]?(?:(?:\\d+|\\d{1,3}(?:${g}\\d{3})+)(?:${d}\\d*)?|${d}\\d+)$`),
    group: new RegExp(g, 'g'),
    decimal: new RegExp(d),
  };
}

/** The number a text typed by a reader means, or NaN when it is not one: "1.250,75" is 1250.75 in Spanish. Digits of any numbering system
 * are read, and groups of thousands must hold three digits. */
export function readNumber(audience: Audience, text: string): number {
  const plain = plainDigits(text).trim();
  const pattern = numberPattern(marksOf(audience));
  if (!pattern.whole.test(plain)) {
    return Number.NaN;
  }
  return Number(plain.replace(pattern.group, '').replace(pattern.decimal, '.').replace('\u2212', '-'));
}
