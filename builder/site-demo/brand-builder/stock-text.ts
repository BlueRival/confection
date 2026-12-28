// The stock as text, for the brand builder of the website: a browser has no folder to read it from.
import fs from 'node:fs';
import path from 'node:path';
import type { StockText } from './preview-of.ts';

/** The data files of the stock folder without the font files, each as short as JSON can be, and the stylesheet of the code block. */
export function stockTextOf(stock: string, codeBlockSheet: string): StockText {
  const names = fs
    .readdirSync(stock, { recursive: true, encoding: 'utf8' })
    .filter((name) => name.endsWith('.json') && !name.startsWith(`fonts${path.sep}`));
  const files = names
    .toSorted()
    .map((name) => [name.split(path.sep).join('/'), JSON.stringify(JSON.parse(fs.readFileSync(path.join(stock, name), 'utf8')))] as const);
  return { files: Object.fromEntries(files), codeBlockCss: fs.readFileSync(codeBlockSheet, 'utf8') };
}
