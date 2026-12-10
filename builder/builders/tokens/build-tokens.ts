// The token builder's work, in the process of the build: it makes dist/tokens from the token files of a work project with Style Dictionary 5, and
// copies the font files of the system to dist/fonts. This file is the edge: it reads the files and writes the output, and Style Dictionary does
// the reading of the token files and the resolving of their aliases. What each output file says is decided in token-css.ts. Light and dark are
// separate dictionaries, and the build of the light one writes the files that need both. Every path is worked out from the work directory it
// is given, and every format is registered on the dictionary of this run only, so runs that go side by side share nothing.
import fs from 'node:fs';
import path from 'node:path';
import StyleDictionary from 'style-dictionary';
import { z } from 'zod';
import { BuilderError, messageOf } from '../../pipeline/builder-error.ts';
import { parsed } from '../../pipeline/schemas.ts';
import { BREAKPOINTS_FILE } from '../../boundaries/breakpoints-file.ts';
import { readBrandFile } from '../../boundaries/brand-file.ts';
import { listTokenFiles } from '../../boundaries/token-tree.ts';
import { TOKEN_VALUES } from '../../boundaries/token-values.ts';
import { filesForMode } from '../../services/token-values.ts';
import type { Mode } from '../../services/token-values.ts';
import { breakpointsJson, customMediaCss, flatJson, tokenSchema, tokensCss, tokensDts, tokensMjs } from './token-css.ts';
import type { Token, TokenNames } from './token-css.ts';
import { tokenOf } from '../../pipeline/token-roles.ts';
import type { BuilderContext } from '../../pipeline/output-builder.ts';
import { removeInside } from '../../pipeline/remove-tree.ts';

// An alias that points at nothing, and every other fault in the files, is raised by Style Dictionary as an error, not a log line.
const LOG = { verbosity: 'silent', warnings: 'error' } as const;

// A file of dist/tokens as the path that the platform writes it at, from its path in the work project.
const inTokens = (file: string): string => path.posix.relative('dist/tokens', file);

// All the tokens of one theme, after the transform that makes the names, in the order of the files.
async function loadMode(mode: Mode, files: readonly string[], dist: string): Promise<readonly Token[]> {
  const dictionary = new StyleDictionary({
    log: LOG,
    source: filesForMode(mode, files),
    platforms: { data: { transforms: ['name/kebab'], buildPath: `${dist}/` } },
  });
  const { allTokens } = await dictionary.getPlatformTokens('data');
  return parsed(z.array(tokenSchema).readonly(), allTokens, `the ${mode} token files`);
}

/**
 * Writes dist/tokens (css/tokens.css, css/custom-media.css, json/breakpoints.json, json/tokens.light.json, json/tokens.dark.json, js/tokens.mjs,
 * js/tokens.d.ts) of the work project in `workDir` from foundations/tokens, with the prefix that brand/brand.json gives, and copies
 * foundations/assets/fonts as it is to dist/fonts. It removes dist/tokens and dist/fonts first, so nothing of an earlier run stays. A fault in
 * the token files fails with a BuilderError that says what the dictionary said.
 */
export async function buildTokens(workDir: string, { tokenRoles }: Pick<BuilderContext, 'tokenRoles'>): Promise<void> {
  const root = path.resolve(workDir);
  const dist = path.join(root, 'dist');
  const { prefix } = readBrandFile(root);
  const names: TokenNames = { prefix, space: tokenOf(tokenRoles, 'tokens.space') };
  removeInside(dist, path.join(dist, 'tokens'));
  removeInside(dist, path.join(dist, 'fonts'));
  // Style Dictionary reads the files itself, by their full paths.
  const files = listTokenFiles(root).map((file) => path.join(root, file));
  try {
    const light = await loadMode('light', files, dist);
    const dark = await loadMode('dark', files, dist);
    const build = new StyleDictionary({
      log: LOG,
      source: filesForMode('light', files),
      hooks: {
        formats: {
          'tokens/css': () => tokensCss(names, light, dark),
          'tokens/custom-media': () => customMediaCss(prefix, light),
          'tokens/breakpoints-json': () => breakpointsJson(light),
          'tokens/json-light': () => flatJson(names, light, 'light'),
          'tokens/json-dark': () => flatJson(names, dark, 'dark'),
          'tokens/mjs': () => tokensMjs(names, light, dark),
          'tokens/dts': () => tokensDts(names, light),
        },
      },
      platforms: {
        tokens: {
          transforms: ['name/kebab'],
          buildPath: `${dist}/tokens/`,
          files: [
            { destination: 'css/tokens.css', format: 'tokens/css' },
            { destination: 'css/custom-media.css', format: 'tokens/custom-media' },
            { destination: inTokens(BREAKPOINTS_FILE), format: 'tokens/breakpoints-json' },
            { destination: inTokens(TOKEN_VALUES.light), format: 'tokens/json-light' },
            { destination: inTokens(TOKEN_VALUES.dark), format: 'tokens/json-dark' },
            { destination: 'js/tokens.mjs', format: 'tokens/mjs' },
            { destination: 'js/tokens.d.ts', format: 'tokens/dts' },
          ],
        },
      },
    });
    await build.buildAllPlatforms();
  } catch (error) {
    throw error instanceof BuilderError ? error : new BuilderError(`the token files failed: ${messageOf(error)}`);
  }
  // foundations/assets/fonts holds the font files and fonts.css. dist/fonts is a copy, which the explorer and the CDN folder serve.
  fs.cpSync(path.join(root, 'foundations', 'assets', 'fonts'), path.join(dist, 'fonts'), { recursive: true });
}
