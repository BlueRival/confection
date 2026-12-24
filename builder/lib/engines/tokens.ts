// Reads token files held in memory: flattens them and resolves aliases, with no build tool.
import { known } from '../../pipeline/known.ts';
import { isToken, parseTokenTree } from '../../boundaries/token-tree.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';

const ALIAS = /^\{([^}]+)\}$/;

/** True for a value that is an alias: a token path in braces, such as {color.white}. */
export const isAlias = (v: Token['$value']): v is `{${string}}` => typeof v === 'string' && ALIAS.test(v);

/** The path in the braces of an alias. Every caller has checked the value with isAlias. */
export const aliasTarget = (v: string): string => known(ALIAS.exec(v)?.[1], `Not an alias: ${v}`);

const childrenOf = (node: TokenTree, path: readonly string[]): [readonly string[], Token | TokenTree][] =>
  Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, val]): [readonly string[], Token | TokenTree] => [[...path, key], val])
    .toReversed();

/** Every token of a tree with the names on its path, `start` first, in the order of the file. A loop with an explicit stack: the children of a group are
 *  pushed in reverse, so they come off in their own order and each group is finished before its next sibling. */
export function tokenEntries(root: TokenTree, start: readonly string[] = []): [readonly string[], Token][] {
  const found: [readonly string[], Token][] = [];
  const stack = childrenOf(root, start);
  for (let next = stack.pop(); next !== undefined; next = stack.pop()) {
    const [path, val] = next;
    if (isToken(val)) {
      found.push([path, val]);
    } else {
      stack.push(...childrenOf(val, path));
    }
  }
  return found;
}

/** The tokens of a tree by their dotted path, such as 'group.role.state'. */
export const flatten = (root: TokenTree): Map<string, Token> => new Map(tokenEntries(root).map(([path, token]) => [path.join('.'), token]));

// Token files that apply to one mode: everything except the other mode's files.
/** The tokens of one theme of the token files that the engines wrote, by their dotted path. */
export function loadMode(files: ReadonlyMap<string, string>, mode: 'light' | 'dark'): ReadonlyMap<string, Token> {
  const other = mode === 'light' ? 'dark' : 'light';
  const map = new Map<string, Token>();
  for (const [path, text] of files) {
    if (!path.endsWith('.tokens.json') || path.endsWith(`.${other}.tokens.json`)) {
      continue;
    }
    for (const [k, v] of flatten(parseTokenTree(text, path))) {
      map.set(k, v);
    }
  }
  return map;
}

// The value at the end of a chain of aliases. A loop that keeps the trail of targets, so a cycle fails with the whole chain named.
function resolveValue(start: Token['$value'], map: ReadonlyMap<string, Token>): Token['$value'] {
  const trail: string[] = [];
  let value = start;
  while (isAlias(value)) {
    const target = aliasTarget(value);
    if (trail.includes(target)) {
      throw new Error(`Alias cycle: ${[...trail, target].join(' -> ')}`);
    }
    const t = map.get(target);
    if (!t) {
      throw new Error(`Alias target not found: ${target}`);
    }
    trail.push(target);
    value = t.$value;
  }
  return value;
}

/** The color of a token of a theme, with every alias followed. */
export function resolveColor(path: string, map: ReadonlyMap<string, Token>): { readonly hex: string } {
  const t = map.get(path);
  if (!t) {
    throw new Error(`Token not found: ${path}`);
  }
  const v = resolveValue(t.$value, map);
  if (!v || typeof v !== 'object' || !('hex' in v) || !v.hex) {
    throw new Error(`Token is not a color: ${path}`);
  }
  return v;
}

type Group<Member> = { [name: string]: Member | Group<Member> };
const isGroup = <Member>(value: Member | Group<Member>): value is Group<Member> => typeof value === 'object' && value !== null;

/** Puts `value` in `root` at the dotted `path`, making the groups on the way. This changes `root`. */
export function setPath<Member>(root: { [name: string]: Member }, path: string, value: Member): void {
  const parts = path.split('.');
  let node: Group<Member> = root;
  for (const p of parts.slice(0, -1)) {
    const next = (node[p] ??= {});
    // A name on the way that holds a value that is no group cannot be written into: assigning into it is a TypeError.
    if (!isGroup(next)) {
      throw new TypeError(`Cannot make a group at ${p}`);
    }
    node = next;
  }
  node[String(parts.at(-1))] = value;
}
