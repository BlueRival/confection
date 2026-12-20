// The edge of the rename step: it writes the copy of the source that the Stencil build compiles for a config whose prefix or color families are not
// the ones the source is written with.
import fs from 'node:fs';
import path from 'node:path';
import { listFiles } from '../../pipeline/sorted-files.ts';
import { isRenamed } from './rename.ts';

/** How the copy is made: `rename` gives the text of a script or a stylesheet in the names of the config. The files under `asIs` already have those names. `isLeftOut` is true for a file that the build does not compile; it is not copied. */
export interface CopyRules {
  readonly rename: (text: string) => string;
  /** The place of a file in the copy, from its place in the source. */
  readonly renamePath: (relative: string) => string;
  readonly asIs: string;
  readonly isLeftOut: (file: string) => boolean;
}

/** Copies every file under `from` to the same place under `to`, with the scripts and the stylesheets renamed. `to` is made new by the caller. */
export function copySource(from: string, to: string, { rename, renamePath, asIs, isLeftOut }: CopyRules): void {
  for (const file of listFiles(from, (one) => !isLeftOut(one))) {
    const target = path.join(to, renamePath(path.relative(from, file)));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    if (isRenamed(file) && !file.startsWith(asIs + path.sep)) {
      fs.writeFileSync(target, rename(fs.readFileSync(file, 'utf8')));
    } else {
      fs.copyFileSync(file, target);
    }
  }
}
