// The edge of the token step: Style Dictionary 5 reads the token files and resolves their aliases, and token-css.ts decides what each output says. Light
// and dark are separate dictionaries. Every format is registered on the dictionary of this run only, so runs side by side share nothing.
import StyleDictionary from 'style-dictionary';
import { z } from 'zod';
import { BuilderError, messageOf } from '../../pipeline/builder-error.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { filesForMode } from '../../services/token-values.ts';
import type { Mode } from '../../services/token-values.ts';
import { describedTokenSchema } from '../../boundaries/token-description.ts';
import { describeTokens } from './describe-tokens.ts';
import { tokenValuesSchema } from '../../boundaries/token-values.ts';
import { customMediaCss, flatOf, tokenSchema, tokensCss, tokensDts, tokensMjs } from './token-css.ts';
import type { Token, TokenNames } from './token-css.ts';

// An alias that points at nothing, and every other fault in the files, is raised by Style Dictionary as an error, not a log line.
const LOG = { verbosity: 'silent', warnings: 'error' } as const;

/** What the token step gives the library: the custom properties of both themes, the custom media queries, the token values as a module with its types, the values of each theme by token name, and the tokens as the description of the library has them. */
export const tokenOutputsSchema = z.object({ css: z.string(), customMedia: z.string(), mjs: z.string(), dts: z.string(), light: tokenValuesSchema, dark: tokenValuesSchema, described: z.array(describedTokenSchema).readonly() }).readonly();
export type TokenOutputs = z.infer<typeof tokenOutputsSchema>;

// All the tokens of one theme, after the transform that makes the names, in the order of the files.
async function loadMode(mode: Mode, files: readonly string[]): Promise<readonly Token[]> {
  const dictionary = new StyleDictionary({ log: LOG, source: filesForMode(mode, files), platforms: { data: { transforms: ['name/kebab'] } } });
  const { allTokens } = await dictionary.getPlatformTokens('data');
  return parsed(z.array(tokenSchema).readonly(), allTokens, `the ${mode} token files`);
}

/** The outputs of the token files at the absolute paths `files`. A fault in the files fails with a BuilderError that says what the dictionary said. */
export async function buildTokens(files: readonly string[], names: TokenNames): Promise<TokenOutputs> {
  try {
    const light = await loadMode('light', files);
    const dark = await loadMode('dark', files);
    return { css: tokensCss(names, light, dark), customMedia: customMediaCss(names.prefix, light), mjs: tokensMjs(names, light, dark), dts: tokensDts(names, light), light: flatOf(names, light), dark: flatOf(names, dark), described: describeTokens(names, light, dark) };
  } catch (error) {
    throw error instanceof BuilderError ? error : new BuilderError(`the token files failed: ${messageOf(error)}`);
  }
}
