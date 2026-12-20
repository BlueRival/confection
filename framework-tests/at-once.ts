// A limit on how many steps run at once, for the pages a test file loads. A page of the samples is heavy work for the processor, and the files
// of the three engines load theirs side by side. With more pages than processors every page waits on the others, and on a machine with few
// processors each page took longer than any limit on a page that hangs. With the limit, the time of one page stays the same on every machine,
// and only the number of pages in a row grows.
import { z } from 'zod';

/** Returns a function that runs a step when fewer than `limit` steps are running, and otherwise waits its turn. */
export function atOnce(limit: number): <T>(step: () => Promise<T>) => Promise<T> {
  z.int().min(1).parse(limit);
  let running = 0;
  const waiting: Array<() => void> = [];
  // A step that ends hands its place to the first step waiting, so a step that comes in between cannot take it.
  const next = (): void => {
    const first = waiting.shift();
    if (first === undefined) running -= 1;
    else first();
  };
  return async <T>(step: () => Promise<T>): Promise<T> => {
    if (running >= limit) await new Promise<void>((resolve) => waiting.push(resolve));
    else running += 1;
    try {
      return await step();
    } finally {
      next();
    }
  };
}

/** The number of pages one file loads at once: its share of the processors, when `files` files load pages side by side, and at least one. */
export const pagesAtOnce = ({ processors, files }: { readonly processors: number; readonly files: number }): number => Math.max(1, Math.floor(processors / files));
