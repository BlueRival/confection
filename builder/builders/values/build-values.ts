// Makes the values that components read at compile time from a config and the data that the token engines derived from it, and writes them as a module.
import { z } from 'zod';
import type { Config } from '../../config/schema.ts';
import { MONTH_NAMES } from '../../config/words.ts';
import { libraryValuesSchema } from '../../boundaries/library-values.ts';
import type { LibraryValues } from '../../boundaries/library-values.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

// What this step reads from the data of the engines.
const engineDataSchema = z.object({
  band: z.object({ count: z.number() }),
  fam: z.object({ info: z.object({ name: z.string() }) }),
});

const spaced = (...parts: readonly string[]): string => parts.filter((part) => part !== '').join(' ');

function brandValues(config: Config): LibraryValues['brand'] {
  const name = config.name ?? '';
  const formalName = config.brand.formalName ?? name;
  const articled = /^the /i.test(config.brand.reference ?? name);
  return {
    name,
    formalName,
    adjective: config.brand.adjective ?? name,
    officialSite: config.brand.officialSite,
    officialWebsite: articled ? spaced('website of the', formalName) : spaced(name, 'website'),
    footerLink: config.brand.footerLink,
    serviceName: config.terms.serviceName,
  };
}

/** The values of the library for a config. `data` is the data that generateTokens gives back. */
export function buildValues(config: Config, data: JsonValue): LibraryValues {
  const engine = engineDataSchema.parse(data);
  const month = MONTH_NAMES.findIndex((name) => name === config.fiscal.startMonth);
  return libraryValuesSchema.parse({
    brand: brandValues(config),
    theme: { default: config.theme.default },
    band: { count: engine.band.count },
    scales: { info: engine.fam.info.name },
    place: { region: config.place.region, postalCode: config.place.postalCode },
    fiscal: { startMonth: config.fiscal.startMonth, startMonthNumber: month + 1 },
  });
}

/** The text of src/generated/values.ts. The type of the values is written out, so the type check of a component does not depend on the config. The one name that
 *  a setting can take from the config, the scale of the info color, is a type of its own. */
export function valuesModule(values: LibraryValues): string {
  return [
    '// The values of the config that components read. Written by the builder; do not edit.',
    'export interface LibraryValues {',
    '  readonly brand: { readonly name: string; readonly formalName: string; readonly adjective: string; readonly officialSite: boolean; readonly officialWebsite: string; readonly footerLink: string; readonly serviceName: string };',
    "  readonly theme: { readonly default: 'light' | 'dark' };",
    '  readonly band: { readonly count: number };',
    '  readonly scales: { readonly info: string };',
    '  readonly place: { readonly region: string; readonly postalCode: string };',
    '  readonly fiscal: { readonly startMonth: string; readonly startMonthNumber: number };',
    '}',
    '/** The scale of the info color. */',
    `export type InfoScale = '${values.scales.info}';`,
    `export const values: LibraryValues = ${JSON.stringify(values, null, 2)};`,
    '',
  ].join('\n');
}

/** The text of src/generated/palette.ts: the names that the `color` setting of an element may have. */
export function paletteModule(offered: readonly string[]): string {
  return [
    '// The palette names of the config. Written by the builder; do not edit.',
    `export const PALETTE_NAMES: readonly string[] = ${JSON.stringify(offered)};`,
    '',
  ].join('\n');
}
