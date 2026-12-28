// Whom a text is written for: the language of the page, and how the page writes dates, times and numbers.
//
// The formats are one short text, such as "uk; time: 24h": a preset, single values, or a preset and then the values that differ from it. The brand file
// gives the first one. The attribute data-formats, on the page, on a part of it, or on one component, goes over it, and the nearest one wins, as with lang.
// What no text sets follows the language. A name or a value that does not exist is left out, as in a stylesheet: the builder checks the brand file, and a
// mistake in a page must not stop the page.
import { values } from '../../generated/values';

const ENGLISH = 'en';

const TIMES = ['24h', 'AM/PM', 'am/pm', 'a.m./p.m.', 'A.M./P.M.'] as const;
const WEEK_STARTS = ['sunday', 'monday', 'saturday'] as const;
const UNITS = ['metric', 'us'] as const;
// The marks between thousands by the name a person writes. A space is one that no line breaks at.
const THOUSANDS: Readonly<Record<string, string>> = { ',': ',', '.': '.', "'": "'", space: '\u202f', none: '' };

/** How dates, times and numbers are written. A value that is not there follows the language. */
export interface Formats {
  /** A date in figures, in the letters D, M and Y: `YYYY-MM-DD`, `DD/MM/YYYY`, `D MMM YYYY`. */
  readonly date?: string;
  readonly time?: (typeof TIMES)[number];
  readonly decimal?: '.' | ',';
  /** The mark between thousands, empty for none. */
  readonly thousands?: string;
  readonly weekStart?: (typeof WEEK_STARTS)[number];
  /** The code of the currency, such as `CAD`. */
  readonly currency?: string;
  /** The month the fiscal year starts in, 1 to 12. */
  readonly fiscalYearStart?: number;
  readonly units?: (typeof UNITS)[number];
  /** The region of the preset, whose way of writing a language is used: `GB` writes English dates as 30 October 2026. */
  readonly region?: string;
}

const PRESETS: Readonly<Record<string, Formats>> = {
  us: { region: 'US', date: 'MM/DD/YYYY', time: 'AM/PM', decimal: '.', thousands: ',', weekStart: 'sunday', currency: 'USD', units: 'us' },
  'canada-en': {
    region: 'CA',
    date: 'YYYY-MM-DD',
    time: 'a.m./p.m.',
    decimal: '.',
    thousands: ',',
    weekStart: 'sunday',
    currency: 'CAD',
    units: 'metric',
  },
  'canada-fr': {
    region: 'CA',
    date: 'YYYY-MM-DD',
    time: '24h',
    decimal: ',',
    thousands: '\u202f',
    weekStart: 'sunday',
    currency: 'CAD',
    units: 'metric',
  },
  uk: { region: 'GB', date: 'DD/MM/YYYY', time: '24h', decimal: '.', thousands: ',', weekStart: 'monday', currency: 'GBP', units: 'metric' },
  europe: { region: '150', date: 'DD/MM/YYYY', time: '24h', decimal: ',', thousands: '.', weekStart: 'monday', currency: 'EUR', units: 'metric' },
  iso: { region: '001', date: 'YYYY-MM-DD', time: '24h', decimal: '.', thousands: '\u202f', weekStart: 'monday', units: 'metric' },
};

/** The year, the month and the day of a date in figures, each once, with a mark between them. */
const DATE = /^(?=.*Y)(?=.*M)(?=.*D)(YYYY|M{1,4}|DD?)([ ./-]|, )(YYYY|M{1,4}|DD?)([ ./-]|, )(YYYY|M{1,4}|DD?)$/;

const oneOf = <const T extends string>(all: readonly T[], text: string): T | undefined => all.find((one) => one === text);

// How each value is read. Text that is no value of it gives nothing.
const READ: Readonly<Record<string, (text: string) => Formats>> = {
  date: (text) => (DATE.test(text) ? { date: text } : {}),
  time: (text) => present('time', oneOf(TIMES, text)),
  decimal: (text) => present('decimal', oneOf(['.', ','], text)),
  thousands: (text) => present('thousands', Object.hasOwn(THOUSANDS, text) ? THOUSANDS[text] : undefined),
  weekStart: (text) => present('weekStart', oneOf(WEEK_STARTS, text)),
  currency: (text) => (/^[A-Z]{3}$/.test(text) ? { currency: text } : {}),
  fiscalYearStart: (text) => present('fiscalYearStart', monthOf(text)),
  units: (text) => present('units', oneOf(UNITS, text)),
};

// The number of a month by its English name, as the brand file gives it.
function monthOf(name: string): number | undefined {
  const names = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });
  return Array.from({ length: 12 }, (_, i) => i + 1).find((month) => names.format(Date.UTC(2026, month - 1)) === name);
}

function present<K extends keyof Formats>(key: K, value: Formats[K]): Formats {
  return value === undefined ? {} : { [key]: value };
}

// One part of a text: a preset by its name, which sets everything it knows, or one value after its name.
function partOf(part: string): Formats {
  const colon = part.indexOf(':');
  const name = (colon < 0 ? part : part.slice(0, colon)).trim();
  if (colon < 0) {
    return Object.hasOwn(PRESETS, name) ? (PRESETS[name] ?? {}) : {};
  }
  return Object.hasOwn(READ, name) ? (READ[name]?.(part.slice(colon + 1).trim()) ?? {}) : {};
}

/** The formats that a text such as "uk; time: 24h" sets. A later part goes over an earlier one. */
export const readFormats = (text: string): Formats => Object.assign({}, ...text.split(';').map(partOf));

/** The language of a text with the formats that go with it. The same two always give the same reader, so readers can be compared. */
export interface Reader {
  readonly language: string;
  readonly formats: Formats;
  /** What tells this reader from every other, for a table of things made for one. */
  readonly key: string;
}
/** A reader, or a language alone, whose formats are then all its own. */
export type Audience = Reader | string;

// Entries are never changed, and a page has few of them.
const readers = new Map<string, Reader>();

/** The reader of a language and a text of formats. */
export function readerFor(language: string, formats = ''): Reader {
  const key = `${language}|${formats}`;
  let reader = readers.get(key);
  if (reader === undefined) {
    reader = { language, formats: readFormats(formats), key };
    readers.set(key, reader);
  }
  return reader;
}

/** The reader of an audience. */
export const asReader = (audience: Audience): Reader => (typeof audience === 'string' ? readerFor(audience) : audience);

/** The standard form of a language code (es-mx is es-MX), or null when the code is not one. */
export const standardCode = (code: string): string | null => {
  try {
    return Intl.getCanonicalLocales(code)[0] ?? null;
  } catch {
    return null;
  }
};

// The value of an attribute on the element and on everything around it, across shadow roots, the nearest first.
function* around(element: Element, attribute: string): Generator<string> {
  for (let at: Element | null = element; at !== null;) {
    const marked: Element | null = at.closest(`[${attribute}]`);
    if (marked !== null) {
      yield marked.getAttribute(attribute) ?? '';
    }
    const inside: Element = marked ?? at;
    const root = inside.getRootNode();
    at = (marked === null ? null : inside.parentElement) ?? (root instanceof ShadowRoot ? root.host : null);
  }
}

/** The language of an element: the lang of the nearest element that has one, across shadow roots, in its standard form. English when there is none. */
export function languageOf(element: Element): string {
  const [nearest] = around(element, 'lang');
  return standardCode(nearest ?? ENGLISH) ?? ENGLISH;
}

/** The reader at the place of an element. `brand` is the text of the brand file. */
export const readerAt = (element: Element, brand: string = values.formats): Reader =>
  readerFor(languageOf(element), [...around(element, 'data-formats'), brand].toReversed().filter(Boolean).join('; '));

/** The languages a format is made for: the one of the reader in the region of its formats, then English for a language the browser has no formats for. A
 *  code that is no language code at all gets English. */
export function localesOf({ language, formats }: Reader): string[] {
  const code = standardCode(language);
  if (code === null) {
    return [ENGLISH];
  }
  return [formats.region === undefined ? code : new Intl.Locale(code, { region: formats.region }).toString(), ENGLISH];
}
