// Reads the files that a config names, such as a logo.
import fs from 'node:fs';
import path from 'node:path';
import { BuilderError, messageOf } from './builder-error.ts';

/** Reads a file by its path. A relative path starts at the folder given, which is the folder of the config. */
export function referenceReader(folder: string): (reference: string) => Buffer {
  return (reference) => {
    const file = path.resolve(folder, reference);
    try {
      return fs.readFileSync(file);
    } catch (error) {
      throw new BuilderError(`The file ${file} cannot be read: ${messageOf(error)}`);
    }
  };
}
