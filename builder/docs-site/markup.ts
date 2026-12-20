// Reads the HTML of a sample into a flat list of tags and texts, and lays such a list out again as code that a person reads: one element per line,
// with the elements inside it further in. The words a page shows stay as they are, so a line breaks only where the break shows nothing.

/** An attribute of a tag. One with no value has null. The value is as the HTML writes it. */
export interface Attribute {
  readonly name: string;
  readonly value: string | null;
}
export interface OpenTag {
  readonly kind: 'open';
  readonly tag: string;
  readonly attributes: readonly Attribute[];
  /** Whether the element ends with its own tag: one such as `br`, and one that the HTML closes with `/>`. */
  readonly alone: boolean;
}
export interface CloseTag {
  readonly kind: 'close';
  readonly tag: string;
}
export interface Text {
  readonly kind: 'text';
  readonly text: string;
}
export type Token = OpenTag | CloseTag | Text;

/** An attribute as HTML writes it. */
export const writeAttribute = ({ name, value }: Attribute): string => (value === null ? name : `${name}="${value}"`);

/** How one kind of code writes a tag, its attributes and a text. */
export interface Dialect {
  readonly tag: (name: string) => string;
  readonly attributes: (tag: OpenTag) => readonly string[];
  readonly text: (text: string) => string;
  /** What ends the tag of an element that ends with its own tag, for the elements of HTML that never have content. */
  readonly voidEnd: string;
}

/** The elements of HTML that never have content. */
const VOID_TAGS: ReadonlySet<string> = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
]);
/** How long a line of code may be before its attributes go on lines of their own. */
export const LINE_LENGTH = 100;
const INDENT = '  ';

const TAG_OR_TEXT = /<\/([a-z][\w-]*)\s*>|<([a-z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/giy;
const ATTRIBUTE = /([^\s=]+)(?:="([^"]*)")?/g;

const readAttributes = (text: string): Attribute[] =>
  [...text.matchAll(ATTRIBUTE)].map((found) => ({ name: found[1] ?? '', value: found[2] ?? null }));

const tokenOf = ([, closed, opened, attributes = '', slash, text]: RegExpExecArray): Token => {
  if (closed !== undefined) {
    return { kind: 'close', tag: closed };
  }
  if (opened === undefined) {
    return { kind: 'text', text: text ?? '' };
  }
  return { kind: 'open', tag: opened, attributes: readAttributes(attributes), alone: slash === '/' || VOID_TAGS.has(opened) };
};

/** Reads HTML. Stops at anything that is no tag and no text, such as a comment or an attribute without quotes. */
export function readMarkup(html: string): Token[] {
  const tokens: Token[] = [];
  const reader = new RegExp(TAG_OR_TEXT);
  while (reader.lastIndex < html.length) {
    const at = reader.lastIndex;
    const found = reader.exec(html);
    if (found === null) {
      throw new Error(`cannot read the HTML at: ${html.slice(at, at + 60)}`);
    }
    tokens.push(tokenOf(found));
  }
  return tokens;
}

// A text that only lays the HTML out: spaces with a line break between them.
const isLayout = (token: Token): boolean => token.kind === 'text' && token.text.includes('\n') && token.text.trim() === '';

/** The place of what is outside every element. */
const TOP = -1;

// The places of the elements whose content can go on lines of its own: those that hold elements and no text. A line break beside a text would be a space.
function brokenElements(tokens: readonly Token[]): ReadonlySet<number> {
  const broken = new Set<number>();
  const open = [{ place: TOP, texts: false, elements: false }];
  for (const [place, token] of tokens.entries()) {
    const parent = open.at(-1);
    if (token.kind === 'text' && parent !== undefined) {
      parent.texts ||= !isLayout(token);
    }
    if (token.kind === 'open' && parent !== undefined) {
      parent.elements = true;
    }
    if (token.kind === 'open' && !token.alone) {
      open.push({ place, texts: false, elements: false });
    }
    if (token.kind === 'close' && open.pop()?.place === TOP) {
      throw new Error(`the tag </${token.tag}> closes nothing`);
    }
    if (token.kind === 'close' && parent?.elements === true && !parent.texts) {
      broken.add(parent.place);
    }
  }
  if (open[0]?.texts === false) {
    broken.add(TOP);
  }
  return broken;
}

function openTag(token: OpenTag, dialect: Dialect, depth: number): string {
  const name = dialect.tag(token.tag);
  const attributes = dialect.attributes(token);
  const alone = VOID_TAGS.has(token.tag) ? dialect.voidEnd : ' />';
  const end = token.alone ? alone : '>';
  const line = `<${[name, ...attributes].join(' ')}${end}`;
  if (attributes.length < 2 || line.length + depth * INDENT.length <= LINE_LENGTH) {
    return line;
  }
  const inner = INDENT.repeat(depth + 1);
  return `<${name}\n${attributes.map((one) => `${inner}${one}\n`).join('')}${INDENT.repeat(depth)}${end.trim()}`;
}

// Puts pieces of code together into lines. A piece goes on the line that is there until that line is ended.
const newSheet = (): { add: (piece: string, depth: number) => void; endLine: () => void; text: () => string } => {
  let code = '';
  let started = false;
  return {
    add: (piece, depth) => {
      code += started ? piece : `${INDENT.repeat(depth)}${piece}`;
      started = true;
    },
    endLine: () => {
      if (started) {
        code += '\n';
      }
      started = false;
    },
    text: () => code.trimEnd(),
  };
};

/** Lays tags and texts out as code. `depth` is how far in the first line is. */
export function printMarkup(tokens: readonly Token[], dialect: Dialect, depth = 0): string {
  const canBreak = brokenElements(tokens);
  const sheet = newSheet();
  // Whether the content of each open element is on lines of its own, from what is outside every element to the innermost. One inside a line of text is not.
  const open = [canBreak.has(TOP)];
  const depthNow = (): number => depth + open.slice(1).filter(Boolean).length;
  for (const [place, token] of tokens.entries()) {
    const breaks = open.at(-1) === true;
    if (token.kind === 'text') {
      if (!breaks) {
        sheet.add(dialect.text(token.text.replace(/\s+/g, ' ')), depthNow());
      }
      continue;
    }
    if (token.kind === 'open') {
      sheet.add(openTag(token, dialect, depthNow()), depthNow());
    }
    if (token.kind === 'open' && !token.alone) {
      open.push(breaks && canBreak.has(place));
    }
    if (token.kind === 'close') {
      open.pop();
      sheet.add(`</${dialect.tag(token.tag)}>`, depthNow());
    }
    if (open.at(-1) === true) {
      sheet.endLine();
    }
  }
  return sheet.text();
}
