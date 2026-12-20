// Pure helpers of the code block: the text of the code, the shortened file name, and the clipboard write.

/** The mark at the start of a file name that was cut at its start. */
export const ELLIPSIS = '...';

const indentOf = (line: string): number => (/^[ \t]*/.exec(line)?.[0] ?? '').length;

/** The text between the tags, without the blank lines around it and without the indent the page gives it. */
export const dedent = (text: string): string => {
  const lines = text
    .replace(/^\s*\n/, '')
    .replace(/\s+$/, '')
    .split('\n');
  const indents = lines.filter((line) => line.trim()).map(indentOf);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(cut)).join('\n');
};

/**
 * The name when it fits (`fits` says so for a text), else the longest end of it that fits behind the ellipsis, at least its last character. It asks about a few lengths only
 * (a search by halves). A loop, no recursion.
 */
export function shortenStart(name: string, fits: (text: string) => boolean): string {
  if (name.length <= 1 || fits(name)) {
    return name;
  }
  let low = 1;
  let high = name.length - 1;
  let best = 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (fits(ELLIPSIS + name.slice(-middle))) {
      best = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return ELLIPSIS + name.slice(-best);
}

/** Whether the text was written to the clipboard. A browser that refuses the write (no permission, a page that is not in focus) did not write it. */
export const isWritten = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};
