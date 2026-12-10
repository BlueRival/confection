// What a token file says, decided without a file: which files apply to a mode, which tokens a file holds, and what a value or a color is
// once its aliases are followed. What a file may hold, where the files are, and reading one are in boundaries/token-tree.ts; reading the tokens of several files is in token-files.ts.
// The facts here (the alias form, the file names of the modes, how a tree becomes tokens) are also in checks/shared/tools/lib/token-files.mjs,
// which the checks of the template still use. Each fact has two homes until the last user of the template file has moved into the
// factory; a change of one is a change of the other.
import { z } from 'zod';
import { isToken, tokenSchema } from '../boundaries/token-tree.ts';
import type { Token, TokenTree } from '../boundaries/token-tree.ts';
import { BuilderError } from '../pipeline/builder-error.ts';

export type Mode = 'light' | 'dark';

/** The value of a token as its file writes it. */
export type TokenValue = Token['$value'];

/** A token with its path (the names of its groups and its own, joined by dots) and the file it is in. */
export const flatTokenSchema = z.object({ path: z.string(), token: tokenSchema, file: z.string() }).readonly();
export type FlatToken = z.infer<typeof flatTokenSchema>;

/** A color value of a token: the hex is what the builders read. */
const colorValueSchema = z.object({ hex: z.string().min(1) }).readonly();
export type ColorValue = z.infer<typeof colorValueSchema>;

const ALIAS = /^\{([^}]+)\}$/;

/** True for a value that is one token path in braces, which stands for the value of that token. */
export const isAlias = (value: unknown): value is string => typeof value === 'string' && ALIAS.test(value);

/** The token path inside the braces of an alias. */
export function aliasTarget(alias: string): string {
  const target = ALIAS.exec(alias)?.[1];
  if (target === undefined) throw new BuilderError(`Not an alias: ${alias}`);
  return target;
}

/** The token files that apply to one mode: every file except the files of the other mode. The order is kept. */
export const filesForMode = (mode: Mode, files: readonly string[]): string[] => {
  const other = mode === 'light' ? 'dark' : 'light';
  return files.filter((file) => !file.endsWith(`.${other}.tokens.json`));
};

/**
 * The tokens of one token tree, in the order the file lists them: a member that is a token is one, and a group is entered where it stands. It works through the
 * groups with a stack of its own, so a deep file cannot overflow the call stack. `file` is the path of the file, which each token carries.
 */
export function flattenTree(tree: TokenTree, file: string): FlatToken[] {
  const out: FlatToken[] = [];
  // A frame is a group being walked: the name it has in its parent (none for the file itself), its members, and the next member to look at.
  const stack = [{ name: '', entries: Object.entries(tree), next: 0 }];
  for (let frame = stack.at(-1); frame !== undefined; frame = stack.at(-1)) {
    const entry = frame.entries[frame.next];
    frame.next += 1;
    if (entry === undefined) {
      stack.pop();
      continue;
    }
    const [key, member] = entry;
    if (isToken(member)) out.push({ path: [...stack.slice(1).map((group) => group.name), key].join('.'), token: member, file });
    else stack.push({ name: key, entries: Object.entries(member), next: 0 });
  }
  return out;
}

/** Follows a chain of aliases to the value at its end. A target that is not in `tokens` and a cycle are errors. */
export function resolveValue(value: TokenValue, tokens: ReadonlyMap<string, FlatToken>): TokenValue {
  const trail: string[] = [];
  const seen = new Set<string>();
  let current = value;
  while (isAlias(current)) {
    const target = aliasTarget(current);
    if (seen.has(target)) throw new BuilderError(`Alias cycle: ${[...trail, target].join(' -> ')}`);
    const found = tokens.get(target);
    if (found === undefined) throw new BuilderError(`Alias target not found: ${target}`);
    trail.push(target);
    seen.add(target);
    current = found.token.$value;
  }
  return current;
}

/** The color that the token at `path` resolves to. A token that is not there and one that is not a color are errors. */
export function resolveHex(path: string, tokens: ReadonlyMap<string, FlatToken>): ColorValue {
  const found = tokens.get(path);
  if (found === undefined) throw new BuilderError(`Token not found: ${path}`);
  const value = resolveValue(found.token.$value, tokens);
  const color = colorValueSchema.safeParse(value);
  if (!color.success) throw new BuilderError(`Token is not a color: ${path}`);
  return color.data;
}
