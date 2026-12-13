// The primitive colors as one lookup, so aliases can be resolved while the semantic tokens are chosen.
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';
import { flatten, aliasTarget, resolveColor } from './tokens.ts';

/** The primitive colors as one lookup: every color by its dotted path, how an alias leads to a hex, the near-black, and the shadow color. */
export function makePalette(
  cfg: NormalizedConfig,
  { rampsObj, brandObj, chartObj }: { readonly rampsObj: TokenTree; readonly brandObj: TokenTree; readonly chartObj: TokenTree },
): {
  readonly primitives: ReadonlyMap<string, Token>;
  readonly hexOfAlias: (alias: string) => string;
  readonly inkHex: string;
  readonly shadowHex: string;
} {
  const primitives = new Map([...flatten(rampsObj), ...flatten(brandObj), ...flatten(chartObj)]);
  const hexOfAlias = (alias: string): string => resolveColor(aliasTarget(alias), primitives).hex;
  const neutral = (grade: number): string => hexOfAlias(`{color.${cfg.neutral.name}.${grade}}`);
  const inkHex = cfg.ink ? cfg.ink.hex : neutral(95);
  const shadowHex = cfg.shape.shadowColor === 'ink' ? inkHex : neutral(90);
  return { primitives, hexOfAlias, inkHex, shadowHex };
}
