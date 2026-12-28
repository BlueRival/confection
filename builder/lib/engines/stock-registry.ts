// The registry of a stock that lies in a folder.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { registryFrom } from './registry.ts';
import type { Registry } from './registry.ts';

/** The readers of the stock folder given. */
export const registryOf = (stockFolder: string): Registry => registryFrom((relative) => readFileSync(join(stockFolder, relative), 'utf8'));
