// What a stylesheet of a custom component may not hold: a color, a font, a corner or a line that is not a token. With one of these the component would keep
// its look when the brand changes.
import { colorsNamed } from 'culori';
import type { LineProblem } from './template.ts';

const ENDS = /[;{}]/g;
const NAME = /^[\w-]+$/;

const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;
const HOLDS_COLOR = /color|background|fill|stroke|border|outline|shadow/;
const LENGTH = /(?<![\w.-])(?:\d+(?:\.\d+)?|\.\d+)(?:px|r?em|pt)\b/;
const HOLDS_LINE = /^(?:border(?!-(?:collapse|spacing))|outline(?!-offset)|stroke-width|text-decoration-thickness)/;
const TOKEN = /var\([^)]*\)/g;

const isNamedColor = (word: string): boolean => Object.hasOwn(colorsNamed, word.toLowerCase());

/** What is wrong with one declaration, or nothing. */
function problemOf(property: string, value: string): string | undefined {
  // What is left when the tokens are taken out.
  const own = value.replace(TOKEN, '');
  if (COLOR.test(own) || (HOLDS_COLOR.test(property) && own.split(/[^\w-]+/).some(isNamedColor))) {
    return 'holds a color: use a token of a color';
  }
  if (/^font(-family)?$/.test(property) && value === own && !/^(inherit|unset)\b/.test(value)) {
    return 'holds a font: use a token of a type style';
  }
  if (property.endsWith('radius') && LENGTH.test(own)) {
    return 'holds a corner: use a token of a radius';
  }
  return HOLDS_LINE.test(property) && !property.endsWith('radius') && LENGTH.test(own) ? 'holds a line: use a token of a border width' : undefined;
}

/** One property of a stylesheet with its value. */
interface Declaration {
  readonly property: string;
  readonly value: string;
  readonly line: number;
}

const linesIn = (text: string): number => text.split('\n').length - 1;

/** The sheet without its comments. Every line stays where it is. */
const withoutComments = (sheet: string): string =>
  sheet
    .split('*/')
    .map((part) => {
      const at = part.indexOf('/*');
      return at === -1 ? part : part.slice(0, at) + '\n'.repeat(linesIn(part.slice(at)));
    })
    .join(' ');

/** The declarations of a stylesheet, in their order. */
export function declarationsOf(sheet: string): readonly Declaration[] {
  const text = withoutComments(sheet);
  const found: Declaration[] = [];
  let from = 0;
  let line = 1;
  for (const { index, 0: end } of text.matchAll(ENDS)) {
    const piece = text.slice(from, index);
    const colon = piece.indexOf(':');
    const property = piece.slice(0, Math.max(colon, 0)).trim();
    // What stands before a { is a selector, which can hold a colon too.
    if (end !== '{' && NAME.test(property)) {
      found.push({ property, value: piece.slice(colon + 1).trim(), line: line + linesIn(piece.slice(0, piece.indexOf(property))) });
    }
    line += linesIn(piece);
    from = index + 1;
  }
  return found;
}

/** The declarations of a stylesheet that are no tokens and must be. */
export const styleProblems = (sheet: string): readonly LineProblem[] =>
  declarationsOf(sheet).flatMap(({ property, value, line }) => {
    const problem = problemOf(property, value);
    return problem === undefined ? [] : [{ line, message: `"${property}: ${value}" ${problem}` }];
  });
