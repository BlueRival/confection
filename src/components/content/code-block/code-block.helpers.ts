// Pure helpers of the code block: the shortened file name.

/** The mark at the start of a file name that was cut at its start. */
export const ELLIPSIS = '...';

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
