// The config of the library as one zod schema: the one place that states its keys, their types, their allowed values, and their defaults. The type of a
// config is `Config`, made from this schema. Every section may be left out; a config of `{}` builds the library with the default look.
import { z } from 'zod';
import { color } from './color.ts';
import { formats } from './formats.ts';
import { choice, flag, pattern, reference, text } from './kinds.ts';
import { list, section, whenValid } from './structure.ts';
import { chart, shape, theme } from './theme.ts';
import { type } from './type.ts';
import { terms } from './words.ts';

const keys = {
  schema: choice([1]).optional(),
  // The first part of every tag and token name: `<prefix>-button`, `--<prefix>-color-...`.
  prefix: pattern(/^[a-z]{2,4}$/, '2 to 4 lower case letters').default('cf'),
  // The brand name, used in the words of the token descriptions.
  name: text().optional(),
  theme: theme.prefault({ default: 'light' }),
  // The default look: one blue key color, from which the engines derive the rest.
  color: color.prefault({ seeds: { from: 'keys', keys: [{ hex: '#2557D6', name: 'blue' }] } }),
  type: type.prefault({ headings: { category: 'sans-humanist' }, body: { category: 'sans-humanist' }, plain: { category: 'mono' } }),
  shape: shape.prefault({}),
  chart: chart.prefault({}),
  terms: terms.prefault({}),
  formats: formats.prefault({}),
  // The folders that hold the components of the application itself, one folder for each component (builder/custom).
  components: list(reference()).default([]),
  // Whether every compiled script comes with a source map, which shows the source of the library in the tools of a browser.
  sourceMaps: flag().default(true),
  // Whether the compiled scripts of the components and of the email module are written as short as they can be. Off, they can be read.
  minify: flag().default(true),
  // Whether the names that only the inside of the library uses are replaced by codes. It needs scripts that are minified and have no source map, because
  // a source map holds the source with every name in it.
  obfuscate: flag().default(false),
};

// The keys that a config had once, and what takes their place.
const removed = {
  signature: 'the colors that the brand states meet the way color.blend says',
  compat: 'it had no effect, so remove it',
  fiscal: 'set formats.fiscalYearStart',
  brand: 'nothing shows its words now: write the name of the company and any statement in your own footer, and remove it',
  place: 'it set the address entry, which the examples under "Address Forms" compose of form fields now, so remove it',
};

export const configSchema = section(keys, { removed, notAMap: 'the config must be a map of keys' }).superRefine((config, context) => {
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
