// The token steps of a build, wired the way the build wires them, for the tests of what they give each other. It writes the token files under the
// folder given and nowhere else.
import fs from 'node:fs';
import path from 'node:path';
import { configSchema } from '../config/schema.ts';
import type { Config, ConfigInput } from '../config/schema.ts';
import { generateTokens } from '../lib/engines/index.ts';
import { registryOf } from '../lib/engines/registry.ts';
import { parseTokenRoles, tokenOf } from '../pipeline/token-roles.ts';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { buildTokens } from '../builders/tokens/build-tokens.ts';
import type { TokenOutputs } from '../builders/tokens/build-tokens.ts';

/** The config of the fixture file `name`, or of no file at all. */
export function fixtureConfig(name?: string): Config {
  const raw: ConfigInput = name === undefined ? {} : JSON.parse(fs.readFileSync(path.join(import.meta.dirname, `${name}.json`), 'utf8'));
  return configSchema.parse(raw);
}

export interface TokenRun {
  readonly config: Config;
  readonly data: unknown;
  readonly report: readonly string[];
  readonly outputs: TokenOutputs;
}

/** What the engines and the token step make for a config, with the token files written under `folder`. */
export async function runTokens(config: Config, folder: string): Promise<TokenRun> {
  const registry = registryOf(STOCK_FOLDER);
  const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
  const tokens = generateTokens(config, { templatePrefix: 'bx', registry, tokenRoles });
  const files = [...tokens.files].map(([name, text]) => {
    const file = path.join(folder, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    return file;
  });
  const outputs = await buildTokens(files.filter((file) => file.endsWith('.tokens.json')), { prefix: config.prefix, space: tokenOf(tokenRoles, 'tokens.space') });
  return { config, data: tokens.data, report: tokens.report, outputs };
}
