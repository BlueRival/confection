// How the tests of the built library in a browser run: out of sight and all pages at once, or in a window a person watches, one page after
// another. SHEET_SHOW=1 opens the window. SHEET_SLOW is the pause in milliseconds between two steps on a page, so that a person can follow them.
import { z } from 'zod';

const showSchema = z.object({ SHEET_SHOW: z.enum(['0', '1']).default('0'), SHEET_SLOW: z.coerce.number().int().min(0).default(150) });

export interface Show {
  /** A person watches: the browser has a window, and the pages load one after another. */
  readonly watched: boolean;
  /** The pause between two steps on a page, in milliseconds. It is 0 when nobody watches. */
  readonly pause: number;
}

/** Reads how to run from the variables of the environment. */
export function readShow(environment: Readonly<Record<string, string | undefined>>): Show {
  const read = showSchema.parse({ SHEET_SHOW: environment['SHEET_SHOW'], SHEET_SLOW: environment['SHEET_SLOW'] });
  const watched = read.SHEET_SHOW === '1';
  return { watched, pause: watched ? read.SHEET_SLOW : 0 };
}
