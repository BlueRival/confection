// Reads the template of a custom component: HTML with the tags of the library. It gives the elements and the texts in their order, and says what
// cannot be read, with its line. Decided here, without a file.

/** An attribute as it is written. One that is a name alone, such as `required`, is on. */
export interface Attribute {
  readonly name: string;
  readonly value: string;
  readonly isOn?: true;
}

/** One piece of a template. An element that holds nothing opens and closes. */
export type Piece =
  | { readonly kind: 'open'; readonly tag: string; readonly attributes: readonly Attribute[]; readonly line: number }
  | { readonly kind: 'close'; readonly line: number }
  | { readonly kind: 'text'; readonly text: string; readonly line: number };

/** Something in a text that is wrong, and its line. */
export interface LineProblem {
  readonly line: number;
  readonly message: string;
}

/** What was read. */
export interface Template {
  readonly pieces: readonly Piece[];
  readonly problems: readonly LineProblem[];
}

const EMPTY = new Set('area br col embed hr img input link meta source track wbr'.split(' '));
const PART = /<!--[\s\S]*?-->|<\/[\w-]+\s*>|<[A-Za-z][\w-]*(?:"[^"]*"|'[^']*'|[^"'<>])*>|[^<]+|</g;
const TAG = /^<\/?([\w-]+)/;
const ATTRIBUTE = /([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+)))?/g;

const CHARACTERS: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00A0' };
const CODED = /&(#x[0-9a-f]+|#\d+|\w+);/gi;

function characterOf(whole: string, code: string): string {
  if (!code.startsWith('#')) {
    return CHARACTERS[code] ?? whole;
  }
  const isHex = code[1]?.toLowerCase() === 'x';
  return String.fromCodePoint(Number.parseInt(code.slice(isHex ? 2 : 1), isHex ? 16 : 10));
}

/** A text of HTML with its characters in place of their codes, such as & for `&amp;`. */
export const decoded = (text: string): string => text.replace(CODED, characterOf);

const attributesOf = (inside: string): Attribute[] =>
  [...inside.matchAll(ATTRIBUTE)].map(([, name = '', double, single, bare]) => {
    const value = double ?? single ?? bare;
    return value === undefined ? { name, value: '', isOn: true } : { name, value: decoded(value) };
  });

// White space is one space, as on a page. White space with a new line between two elements is only how the file is written.
const shownText = (text: string): string => (text.trim() === '' && text.includes('\n') ? '' : decoded(text.replace(/[ \t\r\n]+/g, ' ')));

/** Reads a template. */
export function readTemplate(source: string): Template {
  const pieces: Piece[] = [];
  const problems: LineProblem[] = [];
  const open: { readonly tag: string; readonly line: number }[] = [];
  let line = 1;

  const close = (tag: string): void => {
    const last = open.at(-1);
    if (last?.tag !== tag) {
      const expected = last === undefined ? 'no element is open' : `<${last.tag}> of line ${last.line} is still open`;
      problems.push({ line, message: `</${tag}> closes nothing: ${expected}` });
      return;
    }
    open.pop();
    pieces.push({ kind: 'close', line });
  };
  const start = (text: string, tag: string): void => {
    pieces.push({ kind: 'open', tag, attributes: attributesOf(text.slice(tag.length + 1, -1)), line });
    if (EMPTY.has(tag) || text.endsWith('/>')) {
      pieces.push({ kind: 'close', line });
    } else {
      open.push({ tag, line });
    }
  };
  const read = (part: string): void => {
    const tag = TAG.exec(part)?.[1];
    if (part === '<') {
      problems.push({ line, message: 'this < starts no element that can be read. In a text, write &lt;' });
    } else if (tag !== undefined) {
      (part.startsWith('</') ? close : (name: string) => start(part, name))(tag);
    } else if (!part.startsWith('<!--') && shownText(part) !== '') {
      pieces.push({ kind: 'text', text: shownText(part), line });
    }
  };

  for (const [part] of source.matchAll(PART)) {
    read(part);
    line += part.split('\n').length - 1;
  }
  problems.push(...open.map((one) => ({ line: one.line, message: `<${one.tag}> is never closed` })));
  return { pieces, problems };
}

/** A part of a text: words as they stand, or the way to a value, such as `topic.label`. */
export type TextPart = { readonly words: string } | { readonly path: readonly string[] };

const VALUE = /\{([^{}]*)\}/g;
const PATH = /^[A-Za-z]\w*(\.\w+)*$/;

/** The words and the values of a text. A value that is not a name comes back as a problem. */
export function partsOf(text: string): { readonly parts: readonly TextPart[]; readonly wrong: readonly string[] } {
  const parts: TextPart[] = [];
  const wrong: string[] = [];
  let from = 0;
  const words = (to?: number): void => {
    const between = text.slice(from, to);
    if (between !== '') {
      parts.push({ words: between });
    }
  };
  for (const found of text.matchAll(VALUE)) {
    words(found.index);
    from = found.index + found[0].length;
    const path = (found[1] ?? '').trim();
    if (PATH.test(path)) {
      parts.push({ path: path.split('.') });
    } else {
      wrong.push(found[0]);
    }
  }
  words();
  return { parts, wrong };
}
