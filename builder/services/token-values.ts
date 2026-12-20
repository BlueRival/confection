// What a token file says, decided without a file: which files apply to a mode, and what an alias is.
import { BuilderError } from '../pipeline/builder-error.ts';

export type Mode = 'light' | 'dark';

const ALIAS = /^\{([^}]+)\}$/;

/** True for a value that is one token path in braces, which stands for the value of that token. */
export const isAlias = <Value>(value: Value): value is Value & string => typeof value === 'string' && ALIAS.test(value);

/** The token path inside the braces of an alias. */
export function aliasTarget(alias: string): string {
  const target = ALIAS.exec(alias)?.[1];
  if (target === undefined) {
    throw new BuilderError(`Not an alias: ${alias}`);
  }
  return target;
}

/** The token files that apply to one mode: every file except the files of the other mode. The order is kept. */
export const filesForMode = (mode: Mode, files: readonly string[]): string[] => {
  const other = mode === 'light' ? 'dark' : 'light';
  return files.filter((file) => !file.endsWith(`.${other}.tokens.json`));
};
