// The config of the library as one zod schema: the one place that states its keys, their types, their allowed values, and their defaults. The type of a
// config is `Config`, made from this schema. Every section may be left out; a config of `{}` builds the library with the default look.
import { z } from 'zod';
import { color } from './color.ts';
import { choice, pattern, text } from './kinds.ts';
import { signature } from './signature.ts';
import { section, whenValid } from './structure.ts';
import { compat, shape, theme } from './theme.ts';
import { type } from './type.ts';
import { brand, fiscal, place, terms } from './words.ts';

const keys = {
  schema: choice([1]).optional(),
  // The first part of every tag and token name: `<prefix>-button`, `--<prefix>-color-...`.
  prefix: pattern(/^[a-z]{2,4}$/, '2 to 4 lower case letters').default('cf'),
  // The brand name, used in the words of the token descriptions.
  name: text().optional(),
  theme: theme.prefault({ default: 'light' }),
  // The default look: one blue key color, from which the engines derive the rest.
  color: color.prefault({ seeds: { from: 'keys', keys: [{ hex: '#2557D6', name: 'blue' }] } }),
  signature: signature.prefault({}),
  compat: compat.optional(),
  type: type.prefault({ headings: { category: 'sans-humanist' }, body: { category: 'sans-humanist' }, plain: { category: 'mono' } }),
  shape: shape.prefault({}),
  brand: brand.prefault({}),
  terms: terms.prefault({}),
  place: place.prefault({}),
  fiscal: fiscal.prefault({}),
  // Whether every compiled script comes with a source map, which shows the source of the library in the tools of a browser.
  sourceMaps: z.boolean().default(true),
  // Whether the compiled scripts of the components and of the email module are written as short as they can be. Off, they can be read.
  minify: z.boolean().default(true),
  // Whether the names that only the inside of the library uses are replaced by codes. It needs scripts that are minified and have no source map, because
  // a source map holds the source with every name in it.
  obfuscate: z.boolean().default(false),
};

/** A band stop that names a brand color starts with this, then the name. */
export const BRAND_STOP = 'brand:';

export const configSchema = section(keys, { notAMap: 'the config must be a map of keys' }).superRefine((config, context) => {
  const brandNames = config.color.brand?.map((entry) => entry.name);
  config.signature?.band?.stops?.forEach((stop, index) => {
    const name = typeof stop === 'string' && stop.startsWith(BRAND_STOP) ? stop.slice(BRAND_STOP.length) : undefined;
    if (name !== undefined && brandNames && !brandNames.includes(name)) {
      context.addIssue({
        code: 'custom',
        path: ['signature', 'band', 'stops', index],
        message: `"${name}" is not in color.brand (${brandNames.join(', ')})`,
      });
    }
  });
  if (config.obfuscate && config.sourceMaps) {
    context.addIssue({ code: 'custom', path: ['obfuscate'], message: 'obfuscate needs sourceMaps: false, because a source map holds the source' });
  }
  if (config.obfuscate && !config.minify) {
    context.addIssue({
      code: 'custom',
      path: ['obfuscate'],
      message: 'obfuscate needs minify: true, because a script that is not minified keeps its names',
    });
  }
}, whenValid);

/** A config, after its defaults are filled in. */
export type Config = z.infer<typeof configSchema>;
/** A config as a person writes it. */
export type ConfigInput = z.input<typeof configSchema>;
