// Gives each rule and each style of CSS a line of its own. Decided here, without a page.
const PIECE = /(?:"[^"]*"|'[^']*'|\([^)]*\)|\/\*(?:[^*]|\*(?!\/))*\*\/|[^;{}"'(/]|\/(?!\*))+[;{]?|[;}]/gu;

const spaced = (piece: string): string => {
  const text = piece.replaceAll(/\s+/gu, ' ');
  if (text.endsWith('{')) {
    return `${text.slice(0, -1).trimEnd()} {`;
  }
  return `${text.replace(/^([\w-]+)\s*:\s*/u, '$1: ').replace(/;$/u, '')};`;
};

/** The lines of CSS, each with its indent. CSS that is not complete, as while a person types it, stays as it is. */
export function cssLines(css: string): readonly string[] {
  const pieces = Array.from(css.matchAll(PIECE), ([text]) => text);
  if (pieces.join('') !== css) {
    return css.split('\n');
  }
  const lines: string[] = [];
  let depth = 0;
  for (const piece of pieces.map((text) => text.trim()).filter((text) => text !== '')) {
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
