// The edge of the prefix step: it writes the copy of the source that the Stencil build compiles for a config whose prefix is not the one the source
// is written with.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { isRenamed, renamePrefix } from './rename.ts';

/** Copies every file under `from` to the same place under `to`, with the prefix renamed in the scripts and the stylesheets. `to` is made new by the caller. */
export function copySource(from: string, to: string, prefix: { readonly from: string; readonly to: string }): void {
  for (const file of listFiles(from, () => true)) {
    const target = path.join(to, path.relative(from, file));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    if (isRenamed(file)) fs.writeFileSync(target, renamePrefix(fs.readFileSync(file, 'utf8'), prefix.from, prefix.to));
    else fs.copyFileSync(file, target);
  }
}
