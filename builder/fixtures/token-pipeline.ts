// The token steps of a build, wired the way the build wires them, for the tests of what they give each other. It writes the token files under the
// folder given and nowhere else.
import fs from 'node:fs';
import path from 'node:path';
import { parseConfig } from '../config/parse-config.ts';
import type { Config } from '../config/schema.ts';
import { generateTokens } from '../lib/engines/index.ts';
import { registryOf } from '../lib/engines/registry.ts';
import { parseTokenRoles, tokenOf } from '../pipeline/token-roles.ts';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { buildTokens } from '../builders/tokens/build-tokens.ts';
import type { TokenOutputs } from '../builders/tokens/build-tokens.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

/** The config of the fixture file `name`, or of no file at all. */
export function fixtureConfig(name?: string): Config {
  return parseConfig(name === undefined ? {} : JSON.parse(fs.readFileSync(path.join(import.meta.dirname, `${name}.json`), 'utf8')));
}

export interface TokenRun {
  readonly config: Config;
  readonly data: JsonValue;
  readonly report: readonly string[];
  readonly outputs: TokenOutputs;
}

/** What the engines and the token step make for a config, with the token files written under `folder`. */
export function runTokens(config: Config, folder: string): TokenRun {
  const registry = registryOf(STOCK_FOLDER);
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const tokens = generateTokens(config, { templatePrefix: 'cf', registry, tokenRoles });
  const files = [...tokens.files].map(([name, text]) => {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    return file;
  });
  const outputs = buildTokens(
    files.filter((file) => file.endsWith('.tokens.json')),
    { prefix: config.prefix, space: tokenOf(tokenRoles, 'tokens.space'), theme: config.theme.default },
  );
  return { config, data: tokens.data, report: tokens.report, outputs };
}
