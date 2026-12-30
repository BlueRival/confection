// What a stylesheet of a custom component may not hold: a color, a font, a corner or a line that is not a token. With one of these the component would keep
// its look when the brand changes.
import { colorsNamed } from 'culori';
import type { LineProblem } from './template.ts';

const COMMENT = /\/\*[\s\S]*?\*\//g;
const DECLARATION = /([\w-]+)\s*:\s*([^;{}]+)(?=[;}])/g;

const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;
const HOLDS_COLOR = /color|background|fill|stroke|border|outline|shadow/;
const LENGTH = /(?<![\w-])\d*\.?\d+(?:px|r?em|pt)\b/;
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

const blank = (text: string): string => text.replace(/[^\n]/g, ' ');

/** The declarations of a stylesheet that are no tokens and must be. */
export function styleProblems(sheet: string): readonly LineProblem[] {
  const text = sheet.replace(COMMENT, blank);
  return [...text.matchAll(DECLARATION)].flatMap(({ index, 1: property = '', 2: value = '' }) => {
    const problem = problemOf(property, value.trim());
    return problem === undefined ? [] : [{ line: text.slice(0, index).split('\n').length, message: `"${property}: ${value.trim()}" ${problem}` }];
  });
}
