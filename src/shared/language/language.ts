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

// The standard form of a language code (es-mx is es-MX), or null when the code is not one.
const standard = (code: string): string | null => {
  try {
    return Intl.getCanonicalLocales(code)[0] ?? null;
  } catch {
    return null;
  }
};

// The codes a text is looked for in, from the most exact: zh-Hant-TW, zh-Hant, zh, en.
const lookups = (code: string): string[] => {
  const tags: string[] = [];
  for (let parts = code.split('-'); parts.length > 0; parts = parts.slice(0, -1)) {
    tags.push(parts.join('-'));
  }
  return tags.includes(ENGLISH) ? tags : [...tags, ENGLISH];
};

/** The language of an element: the lang of the nearest element that has one, across shadow roots, in its standard form. English when there is none. */
export function languageOf(element: Element): string {
  for (let at: Element | null = element; at !== null;) {
    const marked = at.closest('[lang]');
    if (marked !== null) {
      return standard(marked.getAttribute('lang') ?? '') ?? ENGLISH;
    }
    const root = at.getRootNode();
    at = root instanceof ShadowRoot ? root.host : null;
  }
  return ENGLISH;
}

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
      new MutationObserver(drawAgain).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'], subtree: true });
    }
  }
  if (known.has(element)) {
    return;
  }
  known.add(element);
  shown.add(new WeakRef(element));
};

// The words of a text for the values: the plural form for the count, then each value in its place, a number written the way of the language.
const words = (text: Text, code: string, values: TextValues): string => {
  const count = values.count;
  const form =
    typeof text === 'string' ? text : ((typeof count === 'number' ? text[new Intl.PluralRules(code).select(count)] : undefined) ?? text.other);
  const numbers = new Intl.NumberFormat(code, { maximumFractionDigits: 10 });
  return form.replace(/\{(\w+)\}/g, (part, name: string) => {
    const value = values[name];
    if (value === undefined) {
      return part;
    }
    return typeof value === 'number' ? numbers.format(value) : value;
  });
};

/**
 * A text in a language: the language of an element, or a language code. The key is a key of the library or one the application defined. With no
 * language that has the key, the text is the key itself.
 */
export function textOf(where: Element | string, key: string, values: TextValues = {}): string {
  const code = typeof where === 'string' ? (standard(where) ?? ENGLISH) : languageOf(where);
  if (typeof where !== 'string') {
    remember(where);
  }
  for (const tag of lookups(code)) {
    const text = page.languages.get(tag)?.[key];
    if (text !== undefined) {
      return words(text, code, values);
    }
  }
  const text: Text | undefined = (english as Texts)[key];
  return text === undefined ? key : words(text, code, values);
}

// A character no text holds, put where the element goes so the text can be split there.
const PLACE = '\u0001';

/**
 * A text with elements of the page inside it, such as a time or a link, as the parts in the order of the language. Each value that is
 * not a string or a number is such an element; the other values go into the words as in textOf.
 */
export function textAround<T extends object>(where: Element | string, key: string, values: Record<string, string | number | T>): (string | T)[] {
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

export { standard as standardCode };
