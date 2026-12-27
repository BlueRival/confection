// The text between the tags of a component that keeps its spaces and line breaks, such as a log or a file.

const indentOf = (line: string): number => (/^[ \t]*/.exec(line)?.[0] ?? '').length;

/** The text without the blank lines around it and without the indent that the page gives it. The indent inside the text stays. */
export const dedent = (text: string): string => {
  const lines = text
    .replace(/^\s*\n/, '')
    .trimEnd()
    .split('\n');
  const indents = lines.filter((line) => line.trim()).map(indentOf);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(cut)).join('\n');
};
