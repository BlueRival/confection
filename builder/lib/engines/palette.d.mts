import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';

/** The primitive colors as one lookup: every color by its dotted path, how an alias leads to a hex, the near-black, and the shadow color. */
export function makePalette(
  cfg: NormalizedConfig,
  files: { readonly rampsObj: TokenTree; readonly brandObj: TokenTree; readonly chartObj: TokenTree },
): {
  readonly primitives: ReadonlyMap<string, Token>;
  readonly hexOfAlias: (alias: string) => string;
  readonly inkHex: string;
  readonly shadowHex: string;
};
