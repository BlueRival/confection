// Reads HTML into its parts, in one flat list: every start of an element knows where its end is. Decided here, without a page.

/** A part of HTML. The end of a start tag is the place of its end tag in the list, or its own place when the element has none. */
export interface Part {
  readonly kind: 'start' | 'end' | 'text' | 'comment';
  readonly text: string;
  readonly name: string;
  readonly place: number;
  end: number;
}

const TOKEN = /<!--(?:(?!-->|<!--).)*-->|<\/?[a-z](?:"[^"]*"|'[^']*'|[^'"<>])*>|[^<]+/gisu;
const VOID = new Set(['area', 'br', 'col', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
// What is in these is text of another kind, or text whose spaces count.
const KEPT = /^(?:pre|textarea|style|script)$|-code-block$/u;

/** Whether the content of an element stays as it is written. */
export const isKept = (name: string): boolean => KEPT.test(name);

function kindOf(text: string): Part['kind'] {
  if (text.startsWith('<!--')) {
    return 'comment';
  }
  if (!text.startsWith('<')) {
    return 'text';
  }
  return text.startsWith('</') ? 'end' : 'start';
}

const nameOf = (text: string): string => text.slice(0, text.search(/[\s>]/u)).replaceAll(/[</]/gu, '').toLowerCase();

function partsOf(html: string): readonly Part[] | undefined {
  const texts = html.match(TOKEN) ?? [];
  return texts.join('') === html ? texts.map((text, place) => ({ kind: kindOf(text), text, name: nameOf(text), place, end: place })) : undefined;
}

/** The parts of HTML, or nothing when an element has no end or an end has no start. */
export function readHtml(html: string): readonly Part[] | undefined {
  const parts = partsOf(html);
  const open: Part[] = [];
  for (const part of parts ?? []) {
    if (part.kind === 'end') {
      const start = open.pop();
      if (start?.name !== part.name) {
        return undefined;
      }
      start.end = part.place;
    } else if (part.kind === 'start' && !part.text.endsWith('/>') && !VOID.has(part.name)) {
      open.push(part);
    }
  }
  return open.length > 0 ? undefined : parts;
}
