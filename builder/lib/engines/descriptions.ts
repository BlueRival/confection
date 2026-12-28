// The descriptions that the engines give the tokens they make (builder/stock/token-descriptions.json): the words a reader of a token file or of a
// token page sees beside a value. `{{name}}` marks the place of a value. The descriptions of the semantic colors are in the table of the roles, and
// the ones of the font stacks in the table of the fonts.
import { z } from 'zod';
import { filled } from '../../boundaries/filled.ts';
import { parsed } from '../../pipeline/schemas.ts';
import type { BandStyle, NormalizedConfig } from './config.ts';
import type { Registry } from './registry.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';

const FILE = 'token-descriptions.json';
const text = z.string().min(1);

const descriptionsSchema = z
  .strictObject({
    white: text,
    black: text,
    /** The ink of a brand that gives it no description of its own. */
    ink: text,
    /** A grade of the ramp of a family. Values: family, grade, luminance. */
    rampGrade: text,
    /** A brand color that the config gives no description. Value: name. */
    brandColor: text,
    /** A published value that the config gives no description. Value: name. */
    official: text,
    /**
     * The colors that are derived from key colors: a key color that anchors a ramp (name, seed, role) or has none (name, seed), the sentence added
     * when it was moved to a grade (description, grade), the record of its source value (name, grade), and a color made for a role that no key color
     * serves (name, role), which for the accent names the harmony too (name, role, harmony).
     */
    derived: z
      .strictObject({
        anchor: text,
        brandOnly: text,
        moved: text,
        source: text,
        functional: text,
        functionalAccent: text,
        filled: text,
        filledAccent: text,
      })
      .readonly(),
    /** A stop of the band: the word for a stop of a gradient and of stripes, and the start of its sentence. Values: verb, place, count. */
    bandStop: z.strictObject({ verb: z.strictObject({ gradient: text, stripes: text }).readonly(), lead: text }).readonly(),
    radius: z.strictObject({ control: text, action: text, container: text, overlay: text, badge: text, detail: text }).readonly(),
    /** What each level of elevation is for, from level 0 up. */
    levels: z.array(text).min(1).readonly(),
  })
  .readonly();
export type Descriptions = z.infer<typeof descriptionsSchema>;

/** The descriptions from the data of their file. Data that does not fit the definition is an error that names the file. */
export const descriptionsOf = (data: z.core.util.JSONType): Descriptions => parsed(descriptionsSchema, data, stockFileName(FILE));

// The file is checked once for each registry, as a registry reads it once.
const checked = new WeakMap<Registry, Descriptions>();

/** The descriptions of a registry. */
export function descriptions(registry: Registry): Descriptions {
  const known = checked.get(registry) ?? descriptionsOf(registry.json(FILE));
  checked.set(registry, known);
  return known;
}

/** The word for a stop of a band of a style: a stripe of stripes, and a stop of any other band. */
export const stopVerb = (style: BandStyle, registry: Registry): string =>
  descriptions(registry).bandStop.verb[style === 'stripes' ? 'stripes' : 'gradient'];

/** The start of the sentence of the stop at `index` (from 0) of a band, with no period: both tokens of a stop start with it. */
export const stopLead = (band: NormalizedConfig['band'], index: number, registry: Registry): string =>
  filled(descriptions(registry).bandStop.lead, { verb: stopVerb(band.style, registry), place: index + 1, count: band.stops.length });
