import type { Token, TokenTree } from '../../boundaries/token-tree.ts';

/** The tokens of one theme of the token files that the engines wrote, by their dotted path. */
export function loadMode(files: ReadonlyMap<string, string>, mode: 'light' | 'dark'): ReadonlyMap<string, object>;

/** The color of a token of a theme, with every alias followed. */
export function resolveColor(path: string, map: ReadonlyMap<string, object>): { readonly hex: string };

/** True for a value that is an alias: a token path in braces, such as {color.white}. */
export function isAlias(value: string): boolean;

/** Puts `value` in `root` at the dotted `path`, making the groups on the way. This changes `root`. */
export function setPath(root: Record<string, Token | TokenTree>, path: string, value: Token): void;
