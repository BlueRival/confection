// HTML with a line for each element and an indent for each level, as a person would write it. Text that touches an element keeps touching it. Decided
// here, without a page.
import { cssLines } from './format-css.ts';
import { isKept, readHtml } from './html-parts.ts';
import type { Part } from './html-parts.ts';

const WIDTH = 80;
const LONGEST = 120;
const STEP = '  ';
// Native elements that stand in a line of text.
const IN_TEXT = new Set('a abbr b bdi bdo br cite code data del dfn em i ins kbd mark q s samp small span strong sub sup time u var wbr'.split(' '));

const isBlank = ({ kind, text }: Part): boolean => kind === 'text' && text.trim() === '';
const isWords = (part: Part | undefined, edge: RegExp): boolean => part?.kind === 'text' && edge.test(part.text);
const contentOf = (parts: readonly Part[], { place, end }: Part): readonly Part[] => parts.slice(place + 1, end);

// Whether an element holds nothing but text and elements that stand in text. An element of a library does when it touches a word.
function standsInText(parts: readonly Part[], part: Part): boolean {
  const touches = isWords(parts[part.place - 1], /\S$/u) || isWords(parts[part.end + 1], /^\S/u);
  const isOne = part.kind === 'start' && (IN_TEXT.has(part.name) || (touches && part.name.includes('-')));
  return isOne && contentOf(parts, part).every(({ kind, name }) => kind === 'text' || IN_TEXT.has(name));
}

// The place after the line of text that starts here: words and the elements that stand among them, or such elements that touch each other. It is the same
// place when one element stands alone.
function endOfText(parts: readonly Part[], from: number, to: number): number {
  let next = from;
  let isText = false;
  for (const part of parts.slice(from, to)) {
    if (part.place === next) {
      if (part.kind !== 'text' && !standsInText(parts, part)) {
        break;
      }
      isText ||= part.kind === 'text' ? !isBlank(part) : next > from && parts[next - 1]?.kind === 'end';
      next = part.end + 1;
    }
  }
  return isText ? next : from;
}

// Text as lines: a break only where a space is, and none in a tag.
function textLines(parts: readonly Part[], indent: string): readonly string[] {
  const words = parts
    .map(({ kind, text }) => (kind === 'text' ? text.replaceAll(/\s+/gu, '\n') : text))
    .join('')
    .trim()
    .split('\n');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if (line !== '' && indent.length + line.length + word.length >= WIDTH) {
      lines.push(indent + line);
      line = word;
    } else {
      line = line === '' ? word : `${line} ${word}`;
    }
  }
  return [...lines, indent + line];
}

// A start tag: on one line, or with a line for each attribute when it is too long for that.
function startTag(tag: string, indent: string): string {
  const name = tag.slice(0, tag.search(/[\s/>]/u));
  const attributes = Array.from(tag.slice(name.length).matchAll(/[^\s"'=<>/]+(?:=(?:"[^"]*"|'[^']*'|[^\s"'>]+))?/gu), ([one]) => one);
  const closing = tag.endsWith('/>') ? '/>' : '>';
  const line = `${indent}${[name, ...attributes].join(' ')}${closing === '>' ? '' : ' '}${closing}`;
  return line.length <= WIDTH || attributes.length < 2
    ? line
    : [indent + name, ...attributes.map((one) => indent + STEP + one), indent + closing].join('\n');
}

function keptElement(parts: readonly Part[], part: Part, indent: string): string {
  const content = contentOf(parts, part)
    .map(({ text }) => text)
    .join('');
  return part.name === 'style'
    ? [indent + part.text, ...cssLines(content).map((line) => indent + STEP + line), `${indent}</style>`].join('\n')
    : `${indent}${part.text}${content}</${part.name}>`;
}

// An element whose content fits behind its start tag, on one line: nothing, or text.
function shortElement(parts: readonly Part[], part: Part, opening: string): string | undefined {
  const content = contentOf(parts, part);
  if (content.every(isBlank)) {
    return `${opening}</${part.name}>`;
  }
  const line = `${opening}${textLines(content, '').join(' ')}</${part.name}>`;
  // An element of a library can stand in a line, as a button does, and then a space at the edge of its text shows.
  const most = part.name.includes('-') ? LONGEST : WIDTH;
  const isText = endOfText(parts, part.place + 1, part.end) === part.end;
  return isText && line.length <= most && !opening.includes('\n') ? line : undefined;
}

// The element that starts at a part, or only its start when its content has lines of its own, and the place to go on from.
function writtenElement(parts: readonly Part[], part: Part, indent: string): { readonly text: string; readonly next: number } {
  if (isKept(part.name)) {
    return { text: keptElement(parts, part, indent), next: part.end + 1 };
  }
  const opening = startTag(part.text, indent);
  const short = part.end === part.place ? opening : shortElement(parts, part, opening);
  return short === undefined ? { text: opening, next: part.place + 1 } : { text: short, next: part.end + 1 };
}

function format(parts: readonly Part[]): string {
  const lines: string[] = [];
  const ends: number[] = [];
  let next = 0;
  for (const part of parts) {
    if (part.place === next) {
      if (part.kind === 'end') {
        ends.pop();
      }
      const indent = STEP.repeat(ends.length);
      const afterText = endOfText(parts, next, ends.at(-1) ?? parts.length);
      if (afterText > next) {
        lines.push(...textLines(parts.slice(next, afterText), indent));
        next = afterText;
      } else if (part.kind === 'start') {
        const written = writtenElement(parts, part, indent);
        lines.push(written.text);
        next = written.next;
        ends.push(...(next <= part.end ? [part.end] : []));
      } else {
        lines.push(...(isBlank(part) ? [] : [indent + part.text]));
        next += 1;
      }
    }
  }
  return lines.join('\n');
}

/** The HTML with line breaks and indents. HTML that is not complete, as while a person types it, stays as it is. */
export function formatHtml(html: string): string {
  const parts = readHtml(html);
  return parts === undefined ? html : format(parts);
}
