// Three kinds of text never break inside themselves, and this file is the one place that says what each is and how the library draws it:
// - A time with its zone ("2:15 p.m. UTC", "04:25 UTC"), and an identifier ("hsc-storefront-prod", "storefront-api-00142": lower case words and numbers joined by hyphens), are
//   each one span of the class `cf-whole`. The base style sheets keep a `cf-whole` on one line.
// - An email address breaks only after the @ and after a dot, and never leaves its last label alone: each piece up to those is a `cf-whole` span, with a break between the pieces.
// A piece of the library that draws text it was given (a table cell, a value, a news text) calls `marked(text)`. A story whose sample data holds one of these kinds in text that
// the author writes (a slotted sentence) calls it too.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

const ZONE = String.raw`(?:\s(?:UTC|GMT|[A-Z]{2,3}T))?`;
const EMAIL = String.raw`[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*`;
const TIME = String.raw`\d{1,2}:\d{2}(?:\s[ap]\.m\.)?${ZONE}|\d{1,2}\s[ap]\.m\.${ZONE}`;
const NAME = String.raw`[a-z][a-z0-9]*(?:-[a-z0-9]+)+`;
// An email address first, so its local part is not read as an identifier, then a time, then a name with hyphens that no other character joins to a longer word.
const KINDS = new RegExp(`(?<email>${EMAIL})|(?<time>${TIME})|(?<![\\w@./:#-])(?<identifier>${NAME})(?![\\w@/:#-]|\\.\\w)`, 'g');
const WHOLE_NAME = new RegExp(`^${NAME}$`);

export type NamedKind = 'identifier' | 'email' | 'time';
export type TextKind = 'text' | NamedKind;

export interface TextPart {
  kind: TextKind;
  text: string;
}

// One drawn piece of a text: plain text, a span, or the list of spans of an email address.
export type MarkedPart = string | VNode | VNode[];

const isNamedKind = (kind: string): kind is NamedKind => kind === 'identifier' || kind === 'email' || kind === 'time';

// In a text, a name with hyphens is an identifier when it has 2 hyphens or a digit: "sign-in" and "read-only" are words.
const isNameInText = (text: string): boolean => /\d/.test(text) || text.split('-').length > 2;

/** Whether the whole text is one identifier: a name in lower case, digits, and hyphens, with no space. */
export const isIdentifier = (text: string): boolean => WHOLE_NAME.test(text);

/** The text as a list of parts, `{ kind, text }`, in order. The kind is `text`, `identifier`, `email`, or `time`. */
export function kindsOf(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let at = 0;
  const plain = (to: number): void => {
    if (to > at) {
      parts.push({ kind: 'text', text: text.slice(at, to) });
    }
  };
  for (const found of text.matchAll(KINDS)) {
    const named = Object.entries(found.groups ?? {}).find(([, group]) => group !== undefined);
    if (named === undefined) {
      continue;
    }
    const [kind, value] = named;
    if (!isNamedKind(kind) || (kind === 'identifier' && !isNameInText(value))) {
      continue;
    }
    plain(found.index);
    parts.push({ kind, text: value });
    at = found.index + value.length;
  }
  plain(text.length);
  return parts;
}

const piece = (text: string): VNode => <span class="cf-whole">{text}</span>;
// The pieces of an email address: each ends after the @ or after a dot, and the last label never stands alone ("example." and "com" are one piece).
const emailPieces = (text: string): string[] => {
  const pieces = text.split(/(?<=[@.])/);
  const last = pieces.length - 2;
  const before = pieces[last];
  const after = pieces[last + 1];
  return before !== undefined && after !== undefined && before.endsWith('.') ? [...pieces.slice(0, last), before + after] : pieces;
};
const draw: Record<TextKind, (text: string) => MarkedPart> = {
  text: (text) => text,
  identifier: piece,
  time: piece,
  email: (text) =>
    emailPieces(text).map((part, index) => (
      <Fragment>
        {index > 0 ? <wbr /> : null}
        {piece(part)}
      </Fragment>
    )),
};

/** The text with each time, identifier, and email address marked so that it never breaks inside itself. A text with none of them comes back as it is. */
export function marked<T>(text: T): T | MarkedPart[] {
  if (typeof text !== 'string') {
    return text;
  }
  const parts = kindsOf(text);
  return parts.every((part) => part.kind === 'text') ? text : parts.map((part) => draw[part.kind](part.text));
}
