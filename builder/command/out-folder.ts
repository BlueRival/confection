// The folder that a library is written to. A build replaces the library of the build before it, and nothing else: a folder with anything in it that this
// command did not write is left alone.
import fs from 'node:fs';
import path from 'node:path';
import { BuilderError } from '../pipeline/builder-error.ts';
import { removeInside } from '../pipeline/remove-tree.ts';
import { isLibrary } from './library-package.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

/** What a build writes into the folder of a library. Anything else in the folder is the user's and stays. */
const WRITTEN = ['package.json', 'LICENSE', 'dist'] as const;

function readJson(file: string): JsonValue | undefined {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return undefined;
  }
}

/** The package.json of the library in the folder, or undefined when the folder is new or empty. Throws when the folder holds anything else. */
export function previousLibrary(out: string): JsonValue | undefined {
  const stats = fs.statSync(out, { throwIfNoEntry: false });
  if (stats === undefined) {
    return undefined;
  }
  if (!stats.isDirectory()) {
    throw new BuilderError(`${out} is a file. Name another folder with --out`);
  }
  if (fs.readdirSync(out).length === 0) {
    return undefined;
  }
  const previous = readJson(path.join(out, 'package.json'));
  if (!isLibrary(previous)) {
    throw new BuilderError(`${out} has files in it that Confection did not write. Name an empty or a new folder with --out`);
  }
  return previous;
}

/** Puts the library that was built in `from` into the folder, in the place of the one before it. package.json comes first: it marks the folder as
 * a library, so after a copy that was cut off the next build may still replace what is there. */
export function replaceLibrary(from: string, out: string): void {
  fs.mkdirSync(out, { recursive: true });
  for (const name of WRITTEN) {
    removeInside(out, path.join(out, name));
    fs.cpSync(path.join(from, name), path.join(out, name), { recursive: true });
  }
}
