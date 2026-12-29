// Token engines: turn the color, signature, type, and shape sections of a config into the 20 design token files
// and the data the template needs.
import { z } from 'zod';
import { normalizeConfig, configContextSchema } from './config.ts';
import type { NormalizedConfig } from './config.ts';
import type { Registry } from './registry.ts';
import { toJson } from './json.ts';
import { brandFile } from './color-brand.tokens.ts';
import { buildRamps, rampsFile } from './color-ramps.tokens.ts';
import { makePalette } from './palette.ts';
import { buildSemanticColor } from './color.tokens.ts';
import { shadowFile, elevationDarkFile } from './shadow.tokens.ts';
import { borderFile, shapeFile } from './shape.tokens.ts';
import { fontFile, typeFile, untestedReport, weightReport } from './fonts.ts';
import { seedsFromPalette } from './palette-seeds.ts';
import { checkContrast, describeFailure } from './contrast.ts';
import { buildData } from './data.ts';
import { deriveExplicit, fillFamilies, KEY_USES } from './derive.ts';
import type { KeyUse, ReadLogo } from './derive.ts';
import { TOKENS_FOLDER } from '../../boundaries/work-project.ts';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import type { Config } from '../../config/schema.ts';
import { functionOf } from '../../pipeline/schemas.ts';
import { tokenRolesSchema } from '../../pipeline/token-roles.ts';

export { checkContrast } from './contrast.ts';

/** The readers of a stock, as `registryFrom` makes them. */
const registrySchema = z
  .object({
    text: functionOf<Registry['text']>(),
    tokens: functionOf<Registry['tokens']>(),
    copy: functionOf<Registry['copy']>(),
    json: functionOf<Registry['json']>(),
  })
  .readonly();

/** What generateTokens takes besides the config: the prefix of the system and the prefix of the template, what reads the logo that the key colors may come from, the stock to read, and the token roles of the template. */
const tokenContextSchema = configContextSchema
  .extend({
    colorsOfLogo: functionOf<ReadLogo>().optional(),
    registry: registrySchema,
    tokenRoles: tokenRolesSchema,
  })
  .readonly();
type TokenContext = z.infer<typeof tokenContextSchema>;

/** What generateTokens gives back: the token files by path with their text, the data of the template, and the report lines. */
const tokensSchema = z
  .object({
    files: z.map(z.string(), z.string()).readonly(),
    data: z.json(),
    report: z.array(z.string()),
    /** What the pages use each key color of the config for, in their order. Empty for a config without key colors. */
    keyUses: z.array(z.enum(KEY_USES)).readonly(),
  })
  .readonly();
type Tokens = z.infer<typeof tokensSchema>;

/** The parts that the token files are written from, besides the semantic colors. */
const partsSchema = z
  .object({
    rampsObj: tokenTreeSchema,
    brandObj: tokenTreeSchema,
    shape: tokenTreeSchema,
    shadow: tokenTreeSchema,
    elevationDark: tokenTreeSchema,
  })
  .readonly();
type Parts = z.infer<typeof partsSchema>;
type Semantic = ReturnType<typeof buildSemanticColor>;

const DIR = TOKENS_FOLDER;
const STATIC_FILES = [
  'primitive/breakpoints-grid',
  'primitive/color-chart',
  'primitive/motion',
  'primitive/opacity',
  'primitive/radius',
  'primitive/size',
  'primitive/space',
  'primitive/z',
  'semantic/elevation.light',
  'semantic/focus',
];

function assembleFiles(cfg: NormalizedConfig, parts: Parts, from: { readonly semantic: Semantic; readonly registry: Registry }): Map<string, string> {
  const { semantic, registry } = from;
  const files = new Map<string, string>();
  const put = (name: string, text: string) => files.set(`${DIR}/${name}.tokens.json`, text);
  for (const name of STATIC_FILES) {
    put(name, registry.text(`tokens/${name}.tokens.json`));
  }
  put('primitive/border', toJson(borderFile(cfg, registry)));
  put('primitive/color-ramps', toJson(parts.rampsObj));
  put('primitive/color-brand', toJson(parts.brandObj));
  put('primitive/font', fontFile(cfg, registry));
  put('primitive/shadow', toJson(parts.shadow));
  put('semantic/color.light', toJson(semantic.light));
  put('semantic/color.dark', toJson(semantic.dark));
  put('semantic/elevation.dark', toJson(parts.elevationDark));
  put('semantic/shape', toJson(parts.shape));
  put('semantic/type', typeFile(cfg, registry));
  return new Map([...files].toSorted(([a], [b]) => (a < b ? -1 : 1)));
}

// The explicit form of a config, what was derived for it, and the names of the brand colors that the brand states itself.
type Expanded = {
  readonly config: Config;
  readonly report: readonly string[];
  readonly stated?: readonly string[];
  readonly keyUses: readonly KeyUse[];
};

// Turns the derived color form into the explicit one. The explicit form may give fewer colors than it has families: the families with none get one.
function expandDerivedForm(config: Config, context: TokenContext, registry: Registry): Expanded {
  const { color: section, statedKeys } = seedsFromPalette(config.color);
  if (section.seeds === undefined) {
    const { color, report } = fillFamilies(section, registry);
    return { config: { ...config, color }, report, keyUses: [] };
  }
  const { color, report, stated, asked, keyUses } = deriveExplicit(section, context, registry);
  // The palette adds key colors of its own after those of the config.
  const own = config.color.seeds === undefined ? 0 : statedKeys;
  return { config: { ...config, color }, report, stated: [...stated.slice(0, statedKeys), ...asked], keyUses: keyUses.slice(0, own) };
}

/** The token files that the engines write for the config given (an object of the config file), by their path from the work directory, with their text. */
export function generateTokens(rawConfig: Config, context: TokenContext): Tokens {
  const { registry } = context;
  const { config, report: derivedReport, stated, keyUses } = expandDerivedForm(rawConfig, context, registry);
  const cfg = normalizeConfig(config, { ...context, stated }, registry);
  const report = [...derivedReport, ...cfg.notes];
  const rampsObj = rampsFile(cfg, buildRamps(cfg), registry);
  const brandObj = brandFile(cfg, registry);
  const palette = makePalette(cfg, { rampsObj, brandObj, chartObj: registry.tokens('tokens/primitive/color-chart.tokens.json') });
  const semantic = buildSemanticColor(cfg, palette, { stock: registry, roles: context.tokenRoles });
  const parts = {
    rampsObj,
    brandObj,
    shape: shapeFile(cfg, registry),
    shadow: shadowFile(cfg, palette.shadowHex, registry),
    elevationDark: elevationDarkFile(cfg, palette.shadowHex, registry),
  };
  const files = assembleFiles(cfg, parts, { semantic, registry });
  report.push(
    ...semantic.notes,
    ...weightReport(cfg, registry, context.tokenRoles),
    ...untestedReport(cfg),
    ...checkContrast(files, context.tokenRoles).map(describeFailure),
  );
  return { files, data: buildData(cfg, { files, palette, semantic, registry, tokenRoles: context.tokenRoles }), report, keyUses };
}
