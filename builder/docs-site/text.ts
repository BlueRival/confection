// The texts of the library and of its README as HTML. They are written in a small part of Markdown: headings, paragraphs, lists with one level inside,
// blocks of code, code between backticks, bold words between two pairs of stars (as plain text inside), links and addresses. Anything else is shown as it is written.

/** A text as HTML shows it, also between the quotes of an attribute. */
export const escaped = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** The address of the page about a name in backticks, or null when there is none. */
export type AddressOf = (name: string) => string | null;
const NOWHERE: AddressOf = () => null;

/** A link that leaves the site. It opens in a new tab, and says so. */
export const outsideLink = (address: string, text: string): string =>
  `<a href="${escaped(address)}" target="_blank" rel="noopener">${text}<span class="cf-visually-hidden-text"> (opens in a new tab)</span></a>`;

export const inlineCode = (text: string): string => `<code class="cf-inline-code">${escaped(text)}</code>`;

const CODE_LINK_OR_ADDRESS = /`([^`]+)`|\[([^\]]+)\]\((https?:[^)\s]+)\)|(https?:\/\/[^\s)]+[^\s).,])|\*\*([^*]+)\*\*/g;

/** One line of text as HTML. */
export function inlineHtml(text: string, addressOf: AddressOf = NOWHERE): string {
  const parts: string[] = [];
  let from = 0;
  for (const match of text.matchAll(CODE_LINK_OR_ADDRESS)) {
    const [whole, code, label, target, address, strong] = match;
    parts.push(escaped(text.slice(from, match.index)));
    from = match.index + whole.length;
    if (strong !== undefined) {
      parts.push(`<strong>${escaped(strong)}</strong>`);
      continue;
    }
    if (code === undefined) {
      parts.push(outsideLink(target ?? address ?? '', escaped(label ?? address ?? '')));
      continue;
    }
    const page = addressOf(code);
    parts.push(page === null ? inlineCode(code) : `<a href="${page}">${inlineCode(code)}</a>`);
  }
  return parts.join('') + escaped(text.slice(from));
}

/** The id of a heading, from its words. */
export const headingId = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

interface Block {
  readonly kind: 'heading' | 'paragraph' | 'item' | 'numbered' | 'nested' | 'code';
  readonly text: string;
  /** The level of a heading, or the language of code. */
  readonly detail: string;
}

const LINE_KINDS: readonly (readonly [RegExp, Block['kind']])[] = [
  [/^(#{1,6}) (.*)$/, 'heading'],
  [/^()- (.*)$/, 'item'],
  [/^()\d+\. (.*)$/, 'numbered'],
  [/^ +()- (.*)$/, 'nested'],
];

function startedBy(line: string): Block {
  for (const [pattern, kind] of LINE_KINDS) {
    const match = pattern.exec(line);
    if (match !== null) {
      return { kind, detail: String(match[1]?.length ?? ''), text: match[2] ?? '' };
    }
  }
  return { kind: 'paragraph', detail: '', text: line.trim() };
}

// The blocks of a text. A line that starts nothing new continues the block before it.
function blocksOf(markdown: string): Block[] {
  const blocks: Block[] = [];
  let code: { readonly language: string; readonly lines: string[] } | null = null;
  let open = false;
  for (const line of markdown.split('\n')) {
    const fence = /^```(\w*)$/.exec(line);
    if (code !== null && fence === null) {
      code.lines.push(line);
    } else if (code !== null) {
      blocks.push({ kind: 'code', detail: code.language, text: code.lines.join('\n') });
      code = null;
    } else if (fence !== null) {
      code = { language: fence[1] ?? '', lines: [] };
    } else {
      const block = startedBy(line);
      const last = blocks.at(-1);
      if (open && block.kind === 'paragraph' && line.trim() !== '' && last !== undefined) {
        blocks[blocks.length - 1] = { ...last, text: `${last.text} ${block.text}` };
      } else if (line.trim() !== '') {
        blocks.push(block);
      }
    }
    open = code === null && fence === null && line.trim() !== '';
  }
  return blocks;
}

const LANGUAGES: Readonly<Record<string, readonly [shown: string, syntax: string]>> = {
  html: ['HTML', 'html'],
  json: ['JSON', 'json'],
  js: ['JavaScript', 'javascript'],
  jsx: ['JavaScript', 'javascript'],
  sh: ['Shell', 'shell'],
  ts: ['TypeScript', 'typescript'],
};
/** A block of code, in the colors of its language. */
export function codeBlock(code: string, language: string, fileName = ''): string {
  const [shown, syntax] = LANGUAGES[language] ?? ['', ''];
  const name = fileName === '' ? '' : ` file-name="${escaped(fileName)}"`;
  return `<cf-code-block${name} language="${shown}" syntax="${syntax}" max-lines="24">${escaped(code)}</cf-code-block>`;
}

const HEADING_LOOK = ['headline-lg', 'headline-md', 'headline-sm', 'title-lg', 'title-md', 'title-sm'];
/** A heading of the level, with an id that a link can name. */
export const heading = (level: number, text: string, id = headingId(text)): string =>
  `<h${level} id="${id}" class="cf-heading cf-heading--${HEADING_LOOK[level - 1] ?? 'title-sm'}">${escaped(text)}</h${level}>`;

// What opens and closes around the items of a list, by the kind of the item before and the one after.
const LIST = { item: 'ul', numbered: 'ol', nested: 'ul' } as const;
type ListKind = keyof typeof LIST;
const listKind = (block: Block | undefined): ListKind | null => (block !== undefined && block.kind in LIST ? (block.kind as ListKind) : null);

// The end of an item and of the lists that end with it, when `next` comes after it. A list inside an item keeps that item open.
function afterItem(kind: ListKind, outer: ListKind | null, next: ListKind | null): string {
  if (next === kind) {
    return '</li>';
  }
  if (next === 'nested') {
    return '<ul>';
  }
  if (kind !== 'nested') {
    return `</li></${LIST[kind]}>`;
  }
  if (outer === null) {
    return '</li></ul>';
  }
  return next === outer ? '</li></ul></li>' : `</li></ul></li></${LIST[outer]}>`;
}

/** A text as HTML. A name in backticks that has a page is a link to it. */
export function textHtml(markdown: string, addressOf: AddressOf = NOWHERE): string {
  const blocks = blocksOf(markdown);
  let outer: ListKind | null = null;
  return blocks
    .map((block, index) => {
      const kind = listKind(block);
      if (block.kind === 'heading') {
        return heading(Number(block.detail), block.text);
      }
      if (block.kind === 'code') {
        return codeBlock(block.text, block.detail);
      }
      if (kind === null) {
        return `<p>${inlineHtml(block.text, addressOf)}</p>`;
      }
      const before = listKind(blocks[index - 1]);
      // After a nested list the list around it goes on, when there is one.
      const open = before === 'nested' ? outer : before;
      const start = before === null || (kind !== 'nested' && open !== kind) ? `<${LIST[kind]}>` : '';
      if (kind !== 'nested') {
        outer = kind;
      } else if (before === null) {
        outer = null;
      }
      return `${start}<li>${inlineHtml(block.text, addressOf)}${afterItem(kind, outer, listKind(blocks[index + 1]))}`;
    })
    .join('\n');
}
