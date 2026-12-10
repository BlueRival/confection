// The edge of the rename step: it writes the copy of the source that the Stencil build compiles for a config whose prefix or color families are not
// the ones the source is written with.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { isRenamed } from './rename.ts';

/** How the copy is made: `rename` gives the text of a script or a stylesheet in the names of the config. The files under `asIs` already have those names. */
export interface CopyRules {
  readonly rename: (text: string) => string;
  readonly asIs: string;
}

/** Copies every file under `from` to the same place under `to`, with the scripts and the stylesheets renamed. `to` is made new by the caller. */
export function copySource(from: string, to: string, { rename, asIs }: CopyRules): void {
  for (const file of listFiles(from, () => true)) {
    const target = path.join(to, path.relative(from, file));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    if (isRenamed(file) && !file.startsWith(asIs + path.sep)) fs.writeFileSync(target, rename(fs.readFileSync(file, 'utf8')));
    else fs.copyFileSync(file, target);
  }
}
