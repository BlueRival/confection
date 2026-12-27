// The colors of the brand band with their places as one custom property, so the stylesheet of the band is the same for every config, and a line can run
// across or upright. A gradient spreads its colors evenly from 0 to 100 percent. Stripes are equal blocks.
import { z } from 'zod';
import type { BandStops } from '../../boundaries/token-description.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const bandSchema = z.object({ band: z.object({ count: z.number().int().min(0), style: z.string() }) });

const clean = (value: number): string => String(Math.round(value * 100) / 100);

function stopPlace(index: number, count: number, stripes: boolean): string {
  if (!stripes) {
    return `${count === 1 ? 0 : clean((index * 100) / (count - 1))}%`;
  }
  return `${index === 0 ? '0' : `${clean((index * 100) / count)}%`} ${clean(((index + 1) * 100) / count)}%`;
}

/** The custom property `--<prefix>-signature-band-stops` and its value, or nothing for a config with no band. `data` is the data that generateTokens gives back. */
export function bandStopsOf(data: JsonValue, prefix: string): BandStops | undefined {
  const { count, style } = bandSchema.parse(data).band;
  if (count === 0 || style === 'none') {
    return undefined;
  }
  const stops = Array.from(
    { length: count },
    (_, index) => `var(--${prefix}-color-signature-band-${index + 1}) ${stopPlace(index, count, style === 'stripes')}`,
  );
  return { property: `--${prefix}-signature-band-stops`, value: stops.join(',') };
}

/** The rule that sets the colors of the band, or '' when there is none. */
export const bandStopsRule = (image: BandStops | undefined): string => (image === undefined ? '' : `:root{${image.property}:${image.value}}`);
