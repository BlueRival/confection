// Loads the registry files the engines read. The registry is the stock of a template folder and is plain data. `registryOf(stockFolder)` makes the four
// readers of one stock folder, each set with caches of its own. Every engine takes the registry from its caller.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseTokenTree } from '../../boundaries/token-tree.ts';
import { jsonValue } from '../../pipeline/schemas.ts';
import { stockFileName } from '../../pipeline/stock-folder.ts';

export function registryOf(stockFolder) {
  const text = (relative) => readFileSync(join(stockFolder, relative), 'utf8');
  const trees = new Map();
  const cache = new Map();

  // The tokens of a token file of the registry, read with the definition of a token file (boundaries/token-tree.ts). The tree cannot be changed: a caller
  // that makes a file from it works on a copy.
  const tokens = (relative) => {
    if (!trees.has(relative)) trees.set(relative, parseTokenTree(text(relative), stockFileName(relative)));
    return trees.get(relative);
  };

  // A copy of a token file of the registry to make a file from: its data with the keys in the order of the stored file, which a file made from it keeps.
  // The stored file is read with the definition first, so a copy is of a file that is right.
  const copy = (relative) => {
    tokens(relative);
    return jsonValue(text(relative), relative);
  };

  // The data of any other JSON file of the registry. Each caller reads it with the schema of that file.
  const json = (relative) => {
    if (!cache.has(relative)) cache.set(relative, jsonValue(text(relative), relative));
    return structuredClone(cache.get(relative));
  };

  return { text, tokens, copy, json };
}
