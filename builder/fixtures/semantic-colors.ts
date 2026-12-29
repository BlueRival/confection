// What the tests of the semantic colors share: a config with eight families, and the build of its color tokens with the stock.
import { parseConfig } from '../config/parse-config.ts';
import type { Config } from '../config/schema.ts';
import { STOCK_FOLDER } from '../pipeline/stock-folder.ts';
import { parseTokenRoles } from '../pipeline/token-roles.ts';
import { brandFile } from '../lib/engines/color-brand.tokens.ts';
import { buildRamps, rampsFile } from '../lib/engines/color-ramps.tokens.ts';
import { tokenTreeSchema } from '../boundaries/token-tree.ts';
import type { Registry } from '../lib/engines/registry.ts';
import { buildSemanticColor } from '../lib/engines/color.tokens.ts';
import { normalizeConfig } from '../lib/engines/config.ts';
import { makePalette } from '../lib/engines/palette.ts';
import { flatten } from '../lib/engines/tokens.ts';
import { registryOf } from '../lib/engines/stock-registry.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

export const registry = registryOf(STOCK_FOLDER);
export const roles = parseTokenRoles(registry.text('token-roles.json'));
export const FAMILIES = [
  { name: 'blue', anchor: '#2557D6' },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
export const NEUTRAL = { name: 'slate', hueFrom: 'blue', tint: 'low' } as const;
export const make = (
  brand: readonly { name: string; hex: string }[],
  extra: Record<string, JsonValue> = {},
  top: Record<string, JsonValue> = {},
): Config =>
  parseConfig({
    ...top,
    color: { brand, families: FAMILIES, neutral: NEUTRAL, ...extra },
  });
export const build = (config: Config, stock: Registry = registry) => {
  const cfg = normalizeConfig(config, { templatePrefix: 'tp' }, registry);
  const rampsObj = rampsFile(cfg, buildRamps(cfg), registry);
  const palette = makePalette(cfg, {
    rampsObj,
    brandObj: brandFile(cfg, registry),
    chartObj: registry.tokens('tokens/primitive/color-chart.tokens.json'),
  });
  return buildSemanticColor(cfg, palette, { stock, roles });
};

export type Result = ReturnType<typeof build>;
export const NAVY = { name: 'blue', hex: '#0A2A66' };
export const MID = { name: 'blue', hex: '#7A7A7A' };
/** The values of the tokens at these paths, in one theme of a result. */
export const valuesOf = (result: Result, mode: 'light' | 'dark', paths: readonly string[]) => {
  const tokens = flatten(tokenTreeSchema.parse(result[mode]));
  return Object.fromEntries(paths.map((path) => [path, tokens.get(path)?.$value]));
};
export const descriptionOf = (result: Result, mode: 'light' | 'dark', path: string) =>
  flatten(tokenTreeSchema.parse(result[mode])).get(path)?.$description;
