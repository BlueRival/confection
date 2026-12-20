// Lists the files of a folder in a stable order. This is an edge: it reads the folder. The order is the order of the names as the program compares
// them (upper case before lower case), the same on every machine and every run, so what is made from the files does not change between runs.
import fs from 'node:fs';
import path from 'node:path';

/**
 * The files under `dir` that `accept` takes, as full paths. The names of a folder are taken in order, and a subfolder is gone through at the place
 * of its name among the files. It works through the subfolders with a stack of its own, so a deep tree cannot overflow the call stack. A folder that
 * is not there is an error.
 */
export function listFiles(dir: string, accept: (file: string) => boolean): string[] {
  const files: string[] = [];
  const pending = [dir];
  for (let next = pending.pop(); next !== undefined; next = pending.pop()) {
    if (fs.statSync(next).isDirectory()) {
      // The stack gives the last one pushed first, so the names go on it from the end.
      for (const name of fs.readdirSync(next).toSorted().toReversed()) {
        pending.push(path.join(next, name));
      }
    } else if (accept(next)) {
      files.push(next);
    }
  }
  return files;
}
