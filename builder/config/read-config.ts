// Reads the config file of a person.
import fs from 'node:fs';
import path from 'node:path';
import { BuilderError, messageOf } from '../pipeline/builder-error.ts';
import type { JsonValue } from '../pipeline/schemas.ts';
import { parseConfig } from './parse-config.ts';
import type { Config } from './schema.ts';

/** A checked config, and the folder that its relative paths start at. */
export interface ReadConfig {
  readonly config: Config;
  readonly references: string;
}

function textOf(file: string): JsonValue {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new BuilderError(`The config file ${file} cannot be read: ${messageOf(error)}`);
  }
}

/** The config of the file, or the default one when there is no file. The path starts at `folder`. */
export function readConfig(file: string | undefined, folder: string): ReadConfig {
  if (file === undefined) {
    return { config: parseConfig({}), references: folder };
  }
  const whole = path.resolve(folder, file);
  return { config: parseConfig(textOf(whole)), references: path.dirname(whole) };
}
