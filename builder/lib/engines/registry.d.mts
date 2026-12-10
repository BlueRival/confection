import type { z } from 'zod';
import type { TokenTree } from '../../boundaries/token-tree.ts';

/** The four readers of one stock folder, each with caches of its own. `registryOf` makes them. */
export interface Registry {
  /** The text of a file of the stock folder, by its path from that folder. */
  text(relative: string): string;
  /** The tokens of a token file, read with the definition of a token file. The tree cannot be changed. */
  tokens(relative: string): TokenTree;
  /** A copy of a token file to make a file from, with the keys in the order of the stored file. */
  copy(relative: string): z.infer<ReturnType<typeof z.json>>;
  /** The data of a JSON file. It is a copy: the caller may keep it and the next read is not changed by it. */
  json(relative: string): z.infer<ReturnType<typeof z.json>>;
}

/** The readers of the stock folder given. */
export function registryOf(stockFolder: string): Registry;
