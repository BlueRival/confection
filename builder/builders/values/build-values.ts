// Makes the values that components read at compile time from a config and the data that the token engines derived from it, and writes them as a module.
import { z } from 'zod';
import type { Config } from '../../config/schema.ts';
import { formatsText } from '../../config/formats.ts';
import { libraryValuesSchema } from '../../boundaries/library-values.ts';
import type { LibraryValues } from '../../boundaries/library-values.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

// What this step reads from the data of the engines.
const engineDataSchema = z.object({
  band: z.object({ count: z.number() }),
});

/** The values of the library for a config. `data` is the data that generateTokens gives back. */
export function buildValues(config: Config, data: JsonValue): LibraryValues {
  const engine = engineDataSchema.parse(data);
  return libraryValuesSchema.parse({
    theme: { default: config.theme.default },
    band: { count: engine.band.count },
    formats: formatsText(config.formats),
  });
}

/** The text of src/generated/values.ts. The type of the values is written out, so the type check of a component does not depend on the config. */
export function valuesModule(values: LibraryValues): string {
  return [
    '// The values of the config that components read. Written by the builder; do not edit.',
    'export interface LibraryValues {',
    "  readonly theme: { readonly default: 'light' | 'dark' };",
    '  readonly band: { readonly count: number };',
    '  readonly formats: string;',
    '}',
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
