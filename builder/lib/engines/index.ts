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
import { checkContrast, describeFailure } from './contrast.ts';
import { buildData } from './data.ts';
import { BRAND_STOP } from '../../config/schema.ts';
import { MOST_BAND_STOPS } from '../../config/signature.ts';
import { deriveExplicit, fillFamilies } from './derive.ts';
import { TOKENS_FOLDER } from '../../boundaries/work-project.ts';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import type { Config } from '../../config/schema.ts';
import { functionOf } from '../../pipeline/schemas.ts';
import { tokenRolesSchema } from '../../pipeline/token-roles.ts';

export { checkContrast } from './contrast.ts';

/** The readers of a stock folder, as `registryOf` makes them. */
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
    readReference: functionOf<(reference: string) => Buffer>().optional(),
    registry: registrySchema,
    tokenRoles: tokenRolesSchema,
  })
  .readonly();
type TokenContext = z.infer<typeof tokenContextSchema>;

/** What generateTokens gives back: the token files by path with their text, the data of the template, and the report lines. */
const tokensSchema = z.object({ files: z.map(z.string(), z.string()).readonly(), data: z.json(), report: z.array(z.string()) }).readonly();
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

type Expanded = { readonly config: Config; readonly report: readonly string[] };

// A band without stops takes them from the brand: `stops` are the brand colors to use, in their order.
function withBand(config: Config, stops: readonly string[]): Expanded {
  const band = { style: 'gradient' as const, ...config.signature.band };
  if (band.stops !== undefined || band.style === 'none') {
    return { config: { ...config, signature: { ...config.signature, band } }, report: [] };
  }
  const names = stops.map((stop) => stop.slice(BRAND_STOP.length)).join(', ');
  return {
    config: { ...config, signature: { ...config.signature, band: { ...band, stops: [...stops] } } },
    report: [`The band has no stops. They are the brand colors ${names}, in that order.`],
  };
}

// The explicit form may give fewer colors than it has families: the families with none get one.
function completeExplicitForm(config: Config, registry: Registry): Expanded {
  const filled = fillFamilies(config.color, registry);
  const stops = (filled.color.brand ?? []).slice(0, MOST_BAND_STOPS).map(({ name }) => `${BRAND_STOP}${name}`);
  const { config: whole, report } = withBand({ ...config, color: filled.color }, stops);
  return { config: whole, report: [...filled.report, ...report] };
}

// Turns the derived color form into the explicit one, and completes the explicit one: a color for every family, and the stops of the band.
function expandDerivedForm(config: Config, context: TokenContext, registry: Registry): Expanded {
  if (config.color.seeds === undefined) {
    return completeExplicitForm(config, registry);
  }
  const derived = deriveExplicit(config.color, context, registry);
  const { config: whole, report } = withBand({ ...config, color: derived.color }, derived.bandStops);
  return { config: whole, report: [...derived.report, ...report] };
}

/** The token files that the engines write for the config given (an object of the config file), by their path from the work directory, with their text. */
export function generateTokens(rawConfig: Config, context: TokenContext): Tokens {
  const { registry } = context;
  const { config, report: derivedReport } = expandDerivedForm(rawConfig, context, registry);
  const cfg = normalizeConfig(config, context, registry);
  const report = [...derivedReport, ...cfg.notes];
  const rampsObj = rampsFile(cfg, buildRamps(cfg), registry);
  const brandObj = brandFile(cfg, registry);
  const palette = makePalette(cfg, { rampsObj, brandObj, chartObj: registry.tokens('tokens/primitive/color-chart.tokens.json') });
  const semantic = buildSemanticColor(cfg, palette, { stock: registry, roles: context.tokenRoles });
  const shapeNotes: string[] = [];
  const parts = {
    rampsObj,
    brandObj,
    shape: shapeFile(cfg, shapeNotes, registry),
    shadow: shadowFile(cfg, palette.shadowHex, registry),
    elevationDark: elevationDarkFile(cfg, palette.shadowHex, registry),
  };
  const files = assembleFiles(cfg, parts, { semantic, registry });
  report.push(
    ...semantic.notes,
    ...shapeNotes,
    ...weightReport(cfg, registry, context.tokenRoles),
    ...untestedReport(cfg),
    ...checkContrast(files, context.tokenRoles).map(describeFailure),
  );
  return { files, data: buildData(cfg, { files, palette, semantic, registry, tokenRoles: context.tokenRoles }), report };
}
