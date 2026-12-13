// The one way the builder deletes a folder with what is in it. A path to delete is built from values, and a value that is empty or wrong can make it a
// folder that was never meant: the folder above, a home folder, the root. So every such delete names a base folder that it must stay inside:
//   1. the base folder is resolved to its real path (links and `..` followed), is a folder, and is at least 2 levels below the root;
//   2. the target is resolved the same way: the real path of the folder it is in, and its own name;
//   3. the target must be the base folder followed by a separator and more. The base folder itself is refused.
// A check that fails ends with an error and deletes nothing. A base folder or a target that is not there is no fault: nothing is to remove.
// A folder that the code made for itself (a temporary folder) is removed whole: it is its own base folder, each thing in it is removed by the steps
// above, and the folder, then empty, is removed last.
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';

const LEVELS = 2;

/** How often and how long apart a removal is tried again when a file is busy, as `fs.rm` takes it. */
const retrySchema = z.object({ maxRetries: z.number().int().nonnegative(), retryDelay: z.number().int().nonnegative() }).readonly();
type Retry = z.infer<typeof retrySchema>;
const ONCE: Retry = { maxRetries: 0, retryDelay: 0 };

const levelsOf = (resolved: string): number => resolved.split(path.sep).filter((part) => part !== '').length;

// What is at a path, the path itself and not what a link at it points to, or null when nothing is there.
const found = (at: string): fs.Stats | null => fs.lstatSync(at, { throwIfNoEntry: false }) ?? null;

// The real path of a base folder, or null when it is not there. Stops when it is empty, not deep enough, or not a folder.
function baseOf(base: string, what: string): string | null {
  if (base === '') throw new Error(`${what} is empty`);
  const stated = path.resolve(base);
  if (levelsOf(stated) < LEVELS) throw new Error(`${what} ${stated} is not at least ${LEVELS} levels below the root`);
  if (!fs.existsSync(stated)) return null;
  const real = fs.realpathSync(stated);
  if (levelsOf(real) < LEVELS) throw new Error(`${what} ${stated} is ${real}, which is not at least ${LEVELS} levels below the root`);
  if (!fs.statSync(real).isDirectory()) throw new Error(`${what} ${stated} is not a folder`);
  return real;
}

// The real path of a target inside the base folder, or null when nothing is there to remove. Stops when the target is not inside the base folder.
function targetOf(base: string, target: string): string | null {
  if (target === '') throw new Error('the path to remove is empty');
  const real = baseOf(base, 'the base folder of a removal');
  const stated = path.resolve(target);
  if (real === null || !fs.existsSync(path.dirname(stated))) return null;
  const resolved = path.join(fs.realpathSync(path.dirname(stated)), path.basename(stated));
  if (!resolved.startsWith(`${real}${path.sep}`)) throw new Error(`the path to remove, ${stated}, is not inside the base folder ${real}`);
  return resolved;
}

// The real path of a folder that is removed whole, or null when it is not there. Stops when it is a file or a link.
function wholeOf(folder: string): string | null {
  if (folder === '') throw new Error('the folder to remove is empty');
  const stated = path.resolve(folder);
  const real = baseOf(stated, 'the folder to remove');
  if (real === null) return null;
  if (found(stated)?.isDirectory() !== true) throw new Error(`the path to remove whole, ${stated}, is not a folder`);
  return real;
}

/** Removes `target`, a file or a folder with all that is in it, when it is inside the folder `base`. Stops, and removes nothing, when it is not. */
export function removeInside(base: string, target: string, retry: Retry = ONCE): void {
  const resolved = targetOf(base, target);
  if (resolved !== null) fs.rmSync(resolved, { recursive: true, force: true, ...retrySchema.parse(retry) });
}

/** `removeInside` that does not hold the process up while it removes. */
export async function removeInsideAsync(base: string, target: string): Promise<void> {
  const resolved = targetOf(base, target);
  if (resolved !== null) await fsp.rm(resolved, { recursive: true, force: true });
}

/** Removes a folder that the caller made for itself, with all that is in it. Stops, and removes nothing, when it is a file, a link, or not at least 2 levels below the root. */
export function removeWhole(folder: string, retry: Retry = ONCE): void {
  const real = wholeOf(folder);
  if (real === null) return;
  for (const name of fs.readdirSync(real)) removeInside(real, path.join(real, name), retry);
  fs.rmdirSync(real);
}

/** `removeWhole` that does not hold the process up while it removes. */
export async function removeWholeAsync(folder: string): Promise<void> {
  const real = wholeOf(folder);
  if (real === null) return;
  for (const name of await fsp.readdir(real)) await removeInsideAsync(real, path.join(real, name));
  await fsp.rmdir(real);
}
