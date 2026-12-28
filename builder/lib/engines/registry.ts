// The registry files the engines read. The registry is the stock and is plain data. `registryFrom(text)` makes the four readers of one stock from what
// gives the text of its files, each set with caches of its own. Every engine takes the registry from its caller. The reader of a folder is stock-registry.ts.
import type { z } from 'zod';
import { parseTokenTree } from '../../boundaries/token-tree.ts';
import type { TokenTree } from '../../boundaries/token-tree.ts';
import { jsonValue } from '../../pipeline/schemas.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';

type Json = z.infer<ReturnType<typeof z.json>>;

/** The four readers of one stock, each with caches of its own. `registryFrom` makes them. */
export interface Registry {
  /** The text of a file of the stock folder, by its path from that folder. */
  text(relative: string): string;
  /** The tokens of a token file, read with the definition of a token file. The tree cannot be changed. */
  tokens(relative: string): TokenTree;
  /** A copy of a token file to make a file from, with the keys in the order of the stored file. */
  copy(relative: string): Json;
  /** The data of a JSON file. It is a copy: the caller may keep it and the next read is not changed by it. */
  json(relative: string): Json;
}

/** The readers of a stock. `text` gives the text of a file of the stock, by its path from the folder of the stock. */
export function registryFrom(text: Registry['text']): Registry {
  const trees = new Map<string, TokenTree>();
  const cache = new Map<string, Json>();

  // The tokens of a token file of the registry, read with the definition of a token file (boundaries/token-tree.ts). The tree cannot be changed: a caller
  // that makes a file from it works on a copy.
  const tokens = (relative: string): TokenTree => {
    const known = trees.get(relative) ?? parseTokenTree(text(relative), stockFileName(relative));
    trees.set(relative, known);
    return known;
  };

  // A copy of a token file of the registry to make a file from: its data with the keys in the order of the stored file, which a file made from it keeps.
  // The stored file is read with the definition first, so a copy is of a file that is right.
  const copy = (relative: string): Json => {
    tokens(relative);
    return jsonValue(text(relative), relative);
  };

  // The data of any other JSON file of the registry. Each caller reads it with the schema of that file.
  const json = (relative: string): Json => {
    const known = cache.get(relative) ?? jsonValue(text(relative), relative);
    cache.set(relative, known);
    return structuredClone(known);
  };

  return { text, tokens, copy, json };
}
