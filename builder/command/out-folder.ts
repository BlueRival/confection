// The folder that a library is written to. A build replaces the library of the build before it, and nothing else: a folder with anything in it that this
// command did not write is left alone.
import fs from 'node:fs';
import path from 'node:path';
import { BuilderError } from '../pipeline/builder-error.ts';
import { removeInside } from '../pipeline/remove-tree.ts';
import { deliveredPackage, filesOfLibrary, isLibrary } from './library-package.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

const PACKAGE = 'package.json';
const LICENSE = 'LICENSE';
// npm adds a file named LICENSE to every package by itself. This one it packs only when the files of the package name it.
const NOTICE = 'NOTICE';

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
  const previous = readJson(path.join(out, PACKAGE));
  if (!isLibrary(previous)) {
    throw new BuilderError(`${out} has files in it that Confection did not write. Name an empty or a new folder with --out`);
  }
  return previous;
}

// Stops when a new file would take the place of one that the build before did not write.
function refuseFilesOfUser(out: string, files: readonly string[], before: readonly string[]): void {
  const taken = files.filter((name) => !before.includes(name) && fs.existsSync(path.join(out, name)));
  if (taken.length > 0) {
    throw new BuilderError(`Confection did not write ${taken.join(', ')} in ${out}, and has to. Move it, or name another folder with --out`);
  }
}

/** Puts the library that was built in `from` into the folder, in the place of the one before it. Anything else in the folder is the user's and stays.
 * package.json comes first and names the old files and the new ones, so after a copy that was cut off the next build may still replace what is there. */
export function replaceLibrary(from: string, out: string): void {
  const built = path.join(from, 'dist');
  const files = [...fs.readdirSync(built), NOTICE].toSorted((a, b) => a.localeCompare(b, 'en'));
  const before = filesOfLibrary(readJson(path.join(out, PACKAGE)));
  refuseFilesOfUser(out, files, before);
  const packageJson: JsonValue = JSON.parse(fs.readFileSync(path.join(from, PACKAGE), 'utf8'));
  const mark = (names: readonly string[]): void =>
    fs.writeFileSync(path.join(out, PACKAGE), `${JSON.stringify(deliveredPackage(packageJson, names), null, 2)}\n`);
  fs.mkdirSync(out, { recursive: true });
  mark([...new Set([...before, ...files])]);
  before.forEach((name) => removeInside(out, path.join(out, name)));
  fs.copyFileSync(path.join(from, LICENSE), path.join(out, LICENSE));
  files.forEach((name) => fs.cpSync(path.join(name === NOTICE ? from : built, name), path.join(out, name), { recursive: true }));
  mark(files);
}
