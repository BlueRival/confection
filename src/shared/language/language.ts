// The texts that components show and speak, in the language of the page.
//
// The language of an element is the lang of the nearest element that has one, across the shadow roots of components, and else English. A text is
// looked for in that language with its region (es-MX), then in the language alone (es), then in English, which the library always has. An
// application adds a language, adds texts to one, or changes texts of one, with defineLanguage (define-language.ts); the components on the page
// are then drawn again. They are also drawn again when a lang on the page changes. A lang inside the shadow root of a component is not watched.
//
// The texts an application defines live in one table of the page, not in a value the application holds: a component is made by the browser from its
// tag, and has no other way to reach them. The table is shared by every copy of the library on the page, such as two parts of an application built
// apart, so each copy shows the texts the application gave. Each copy keeps its own English, the texts of its own version, as the last place a text
// is looked for. defineLanguage is the one way to change the table.
import { forceUpdate } from '@stencil/core';
import { english } from './english';
import { numberFormat } from './numbers';
import { asReader, languageOf, readerAt, standardCode } from './reader';
import type { Audience, Formats, Reader } from './reader';

/**
 * A text: words, or words for each plural rule of the language (zero, one, two, few, many, other), chosen by the value `count`. "other" is always
 * given. A part in braces, {name}, is a value put in.
 */
export type Text =
  | string
  | { readonly zero?: string; readonly one?: string; readonly two?: string; readonly few?: string; readonly many?: string; readonly other: string };
/** Texts by their keys. */
export type Texts = Readonly<Record<string, Text>>;
/** The values put into a text, by the names in its braces. */
export type TextValues = Readonly<Record<string, string | number>>;

const ENGLISH = 'en';

// The table of the page: the texts the application defined, by language, and how each copy of the library draws its components again.
interface Page {
  readonly languages: Map<string, Texts>;
  readonly redraws: Set<() => void>;
}
const PAGE = Symbol.for('confection.languages');
const held: Page | undefined = Reflect.get(globalThis, PAGE);
const page: Page = held ?? { languages: new Map(), redraws: new Set() };
Reflect.set(globalThis, PAGE, page);

// The codes a text is looked for in, from the most exact: zh-Hant-TW, zh-Hant, zh, en.
const lookups = (code: string): string[] => {
  const tags: string[] = [];
  for (let parts = code.split('-'); parts.length > 0; parts = parts.slice(0, -1)) {
    tags.push(parts.join('-'));
  }
  return tags.includes(ENGLISH) ? tags : [...tags, ENGLISH];
};

// The components that have shown a text. Each is held weakly, so one taken off the page can be let go.
const known = new WeakSet<Element>();
const shown = new Set<WeakRef<Element>>();
let watching = false;

const drawAgain = (): void => {
  for (const ref of shown) {
    const element = ref.deref();
    if (element === undefined) {
      shown.delete(ref);
    } else {
      forceUpdate(element);
    }
  }
};

const remember = (element: Element): void => {
  if (!watching) {
    watching = true;
    page.redraws.add(drawAgain);
    // A server that draws the page has no observer, and its page does not change after it is drawn.
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(drawAgain).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang', 'data-formats'],
        subtree: true,
      });
    }
  }
  if (known.has(element)) {
    return;
  }
  known.add(element);
  shown.add(new WeakRef(element));
};

/** The language and the formats at the place of an element. The element is drawn again when one of them changes. */
export function readerOf(element: Element): Reader {
  remember(element);
  return readerAt(element);
}

/** The formats at the place of an element: those of the brand file, with what the page and its parts set over them. A value nobody set is not there. */
export const formatsOf = (element: Element): Formats => readerAt(element).formats;

// The words of a text for the values: the plural form for the count, then each value in its place, a number written the way of the reader.
const words = (text: Text, reader: Reader, values: TextValues): string => {
  const count = values.count;
  const form =
    typeof text === 'string'
      ? text
      : ((typeof count === 'number' ? text[new Intl.PluralRules(reader.language).select(count)] : undefined) ?? text.other);
  return form.replace(/\{(\w+)\}/g, (part, name: string) => {
    const value = values[name];
    if (value === undefined) {
      return part;
    }
    return typeof value === 'number' ? numberFormat(reader, { maximumFractionDigits: 10 }).format(value) : value;
  });
};

// The words for a.m. and p.m. in the form of the reader. A language with words of its own for them keeps those.
function halfDay(word: string, { formats }: Reader): string {
  const letters = word.replace(/[.\s]/g, '').toLowerCase();
  const { time } = formats;
  if (time === undefined || time === '24h' || (letters !== 'am' && letters !== 'pm')) {
    return word;
  }
  return time.split('/')[letters === 'am' ? 0 : 1] ?? word;
}

/**
 * A text for a reader: the one at the place of an element, or a language code. The key is a key of the library or one the application defined. With no
 * language that has the key, the text is the key itself.
 */
export function textOf(where: Element | Audience, key: string, values: TextValues = {}): string {
  const given = typeof where !== 'string' && 'closest' in where ? readerOf(where) : asReader(where);
  const code = standardCode(given.language) ?? ENGLISH;
  const reader = code === given.language ? given : asReader(code);
  const text =
    lookups(code)
      .map((tag) => page.languages.get(tag)?.[key])
      .find((one) => one !== undefined) ?? (english as Texts)[key];
  if (text === undefined) {
    return key;
  }
  const written = words(text, reader, values);
  return key === 'am' || key === 'pm' ? halfDay(written, reader) : written;
}

// A character no text holds, put where the element goes so the text can be split there.
const PLACE = '\u0001';

/**
 * A text with elements of the page inside it, such as a time or a link, as the parts in the order of the language. Each value that is
 * not a string or a number is such an element; the other values go into the words as in textOf.
 */
export function textAround<T extends object>(where: Element | Audience, key: string, values: Record<string, string | number | T>): (string | T)[] {
  const nodes: T[] = [];
  const inserted: Record<string, string | number> = {};
  for (const [name, value] of Object.entries(values)) {
    if (typeof value === 'object') {
      inserted[name] = `${PLACE}${nodes.length}${PLACE}`;
      nodes.push(value);
    } else {
      inserted[name] = value;
    }
  }
  const parts = textOf(where, key, inserted).split(PLACE);
  return parts.flatMap((part, index) => {
    const one = index % 2 ? nodes[Number(part)] : part;
    return one === undefined || one === '' ? [] : [one];
  });
}

/** Puts texts into a language, over the texts of the same keys, and draws the components of every copy again. The texts are checked by defineLanguage. */
export function addTexts(code: string, texts: Texts): void {
  page.languages.set(code, { ...page.languages.get(code), ...texts });
  for (const redraw of page.redraws) {
    redraw();
  }
}

export { languageOf };
