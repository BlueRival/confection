// What a spec file asks of its token group: the tokens of the group as the engines write them for the config of the spec files, and the custom
// properties they become.
import fs from 'node:fs';
import path from 'node:path';
import { isToken, parseTokenTree } from '../builder/boundaries/token-tree.ts';
import { loadMode, resolveColor } from '../builder/lib/engines/tokens.ts';
import type { Token, TokenTree } from '../builder/boundaries/token-tree.ts';
import { generatedProperties } from './sheets.ts';
import { PREFIX, SPEC_TOKEN_FILES } from './spec-root.ts';

export type Tier = 'primitive' | 'semantic';
/** One token of a group: its path, and the token of each theme file that has it. */
export interface GroupToken {
  readonly path: string;
  readonly token: Token;
  readonly file: string;
}

// The tokens of a tree, without recursion: a list of the groups still to read.
function tokensOf(tree: TokenTree, file: string): GroupToken[] {
  const found: GroupToken[] = [];
  const open: { readonly path: readonly string[]; readonly group: TokenTree }[] = [{ path: [], group: tree }];
  for (let next = open.pop(); next !== undefined; next = open.pop()) {
    for (const [name, member] of Object.entries(next.group)) {
      const at = [...next.path, name];
      if (isToken(member)) {
        found.push({ path: at.join('.'), token: member, file });
      } else {
        open.push({ path: at, group: member });
      }
    }
  }
  return found.toSorted((a, b) => (a.path < b.path ? -1 : 1));
}

/** The files of a group: `<name>.tokens.json`, or one file for each theme, `<name>.light.tokens.json` and `<name>.dark.tokens.json`. */
export function groupFiles(tier: Tier, name: string): string[] {
  const folder = path.join(SPEC_TOKEN_FILES, tier);
  return fs
    .readdirSync(folder)
    .filter((file) => file === `${name}.tokens.json` || file === `${name}.light.tokens.json` || file === `${name}.dark.tokens.json`);
}

/** The tokens of every file of a group. */
export function groupTokens(tier: Tier, name: string): GroupToken[] {
  return groupFiles(tier, name).flatMap((file) =>
    tokensOf(parseTokenTree(fs.readFileSync(path.join(SPEC_TOKEN_FILES, tier, file), 'utf8'), file), file),
  );
}

/** The tokens with no custom property: neither one of their name nor, for a token of several values, ones that start with it. */
export function withoutProperty(tokens: readonly GroupToken[]): string[] {
  const properties = [...generatedProperties()];
  const has = (name: string): boolean => properties.some((property) => property === name || property.startsWith(`${name}-`));
  return [...new Set(tokens.map((one) => one.path))].filter((tokenPath) => !has(`--${PREFIX}-${tokenPath.replaceAll('.', '-')}`));
}

/** The color of a token in one theme, as a hex, with every alias followed: the answer for a token path. A token that does not exist is an error. */
export function themeColors(theme: 'light' | 'dark'): (tokenPath: string) => string {
  const files = new Map<string, string>();
  for (const tier of ['primitive', 'semantic']) {
    const folder = path.join(SPEC_TOKEN_FILES, tier);
    for (const file of fs.readdirSync(folder)) {
      files.set(`${tier}/${file}`, fs.readFileSync(path.join(folder, file), 'utf8'));
    }
  }
  const tokens = loadMode(files, theme);
  return (tokenPath) => resolveColor(tokenPath, tokens).hex;
}
