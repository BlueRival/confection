// Gives each rule and each style of CSS a line of its own. Decided here, without a page.
const PIECE = /(?:"[^"]*"|'[^']*'|\([^)]*\)|\/\*.*?\*\/|[^;{}"'(])+[;{]?|\}/gsu;

const spaced = (piece: string): string => {
  const text = piece.replaceAll(/\s+/gu, ' ');
  if (text.endsWith('{')) {
    return `${text.slice(0, -1).trimEnd()} {`;
  }
  return `${text.replace(/^([\w-]+)\s*:\s*/u, '$1: ').replace(/;$/u, '')};`;
};

/** The lines of CSS, each with its indent. */
export function cssLines(css: string): readonly string[] {
  const lines: string[] = [];
  let depth = 0;
  for (const piece of Array.from(css.matchAll(PIECE), ([text]) => text.trim()).filter((text) => text !== '')) {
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
