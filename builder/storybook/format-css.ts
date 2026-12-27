// Gives each rule and each style of CSS a line of its own. Decided here, without a page.
// A string, a bracket or a comment without an end runs to the end of the text, so no part of the text is read twice.
const TOKEN = /"[^"]*"?|'[^']*'?|\([^)]*\)?|\/\*.*?(?:\*\/|$)|[;{}]|[^;{}"'(/]+|\//gsu;
const ENDS = [
  ['"', '"'],
  ["'", "'"],
  ['(', ')'],
  ['/*', '*/'],
] as const;

const hasNoEnd = (token: string): boolean =>
  ENDS.some(([start, end]) => token.startsWith(start) && !(token.endsWith(end) && token.length >= start.length + end.length));

/** The pieces of CSS: the start of a rule, a style, or the end of a rule. */
function piecesOf(tokens: readonly string[]): readonly string[] {
  const pieces: string[] = [];
  let piece = '';
  for (const token of tokens) {
    if (token === '}') {
      pieces.push(piece);
      piece = '';
    }
    piece += token;
    if (/^[;{}]$/u.test(token)) {
      pieces.push(piece);
      piece = '';
    }
  }
  return [...pieces, piece].map((text) => text.trim()).filter((text) => text !== '');
}

const spaced = (piece: string): string => {
  const text = piece.replaceAll(/\s+/gu, ' ');
  if (text.endsWith('{')) {
    return `${text.slice(0, -1).trimEnd()} {`;
  }
  return `${text.replace(/^([\w-]+)\s*:\s*/u, '$1: ').replace(/;$/u, '')};`;
};

/** The lines of CSS, each with its indent. CSS that is not complete, as while a person types it, stays as it is. */
export function cssLines(css: string): readonly string[] {
  const tokens = Array.from(css.matchAll(TOKEN), ([text]) => text);
  if (tokens.slice(-1).some(hasNoEnd)) {
    return css.split('\n');
  }
  const lines: string[] = [];
  let depth = 0;
  for (const piece of piecesOf(tokens)) {
    if (piece === '}') {
      depth = Math.max(0, depth - 1);
    }
    lines.push(`${'  '.repeat(depth)}${piece === '}' ? piece : spaced(piece)}`);
    if (piece.endsWith('{')) {
      depth += 1;
    }
  }
  return lines;
}
