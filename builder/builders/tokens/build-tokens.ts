// The token step: read-tokens.ts makes the tokens of each theme from the texts of the token files, and token-css.ts decides what each output says.
import { z } from 'zod';
import { known } from '../../pipeline/known.ts';
import { filesForMode } from '../../services/token-values.ts';
import type { Mode } from '../../services/token-values.ts';
import { describedTokenSchema } from '../../boundaries/token-description.ts';
import { describeTokens } from './describe-tokens.ts';
import { tokenValuesSchema } from '../../boundaries/token-values.ts';
import { readTokens } from './read-tokens.ts';
import type { TokenFile } from './read-tokens.ts';
import { customMediaCss, flatOf, tokensCss, tokensDts, tokensMjs } from './token-css.ts';
import type { TokenNames } from './token-css.ts';

/** What the token step gives the library: the custom properties of both themes, the custom media queries, the token values as a module with its types, the values of each theme by token name, and the tokens as the description of the library has them. */
export const tokenOutputsSchema = z
  .object({
    css: z.string(),
    customMedia: z.string(),
    mjs: z.string(),
    dts: z.string(),
    light: tokenValuesSchema,
    dark: tokenValuesSchema,
    described: z.array(describedTokenSchema).readonly(),
  })
  .readonly();
export type TokenOutputs = z.infer<typeof tokenOutputsSchema>;

const forMode = (mode: Mode, files: ReadonlyMap<string, string>): TokenFile[] =>
  filesForMode(mode, [...files.keys()]).map((path) => ({ path, text: known(files.get(path), `There is no token file ${path}`) }));

/** The outputs of the token files, given as the text of each by its path. A fault in the files is a BuilderError that names the file and the token. */
export function buildTokens(files: ReadonlyMap<string, string>, names: TokenNames): TokenOutputs {
  const light = readTokens(forMode('light', files));
  const dark = readTokens(forMode('dark', files));
  return {
    css: tokensCss(names, light, dark),
    customMedia: customMediaCss(names.prefix, light),
    mjs: tokensMjs(names, light, dark),
    dts: tokensDts(names, light),
    light: flatOf(names, light),
    dark: flatOf(names, dark),
    described: describeTokens(names, light, dark),
  };
}
