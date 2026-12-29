// The names of the hues: the color wheel in zones, each with a color word.
import { z } from 'zod';
import { parsed } from '../../pipeline/schemas.ts';
import { stockFileName } from '../../pipeline/stock-file-name.ts';
import { norm } from './harmony.ts';
import type { Registry } from './registry.ts';

export type Zone = { readonly name: string; readonly alt: string; readonly from: number; readonly to: number };

// The file of the hue zones of the registry: a note for its reader, and the zones. A zone runs from `from` up to `to`, in degrees of hue, and past 360.
const hueZonesSchema = z
  .strictObject({
    note: z.string(),
    zones: z
      .array(
        z
          .strictObject({ name: z.string().min(1), alt: z.string().min(1), from: z.number().min(0).max(360), to: z.number().min(0).max(360) })
          .readonly(),
      )
      .min(1)
      .readonly(),
  })
  .readonly();

// A zone of the file of the hue zones. The file covers the whole circle and holds every zone that the roles name, so a zone that is missing is a fault of the file.
function found(zone: Zone | undefined, what: string): Zone {
  if (zone === undefined) {
    throw new TypeError(`The file of the hue zones has no zone for ${what}`);
  }
  return zone;
}

/** The zones of the color wheel. */
export class Zones {
  readonly list: readonly Zone[];

  constructor(registry: Registry) {
    this.list = parsed(hueZonesSchema, registry.json('hue-zones.json'), stockFileName('hue-zones.json')).zones;
  }

  of(h: number): Zone {
    return found(
      this.list.find((zone) => (zone.from < zone.to ? h >= zone.from && h < zone.to : h >= zone.from || h < zone.to)),
      `hue ${h}`,
    );
  }

  named(name: string): Zone {
    return found(
      this.list.find((zone) => zone.name === name),
      `zone ${name}`,
    );
  }

  center(zone: Zone): number {
    const width = norm(zone.to - zone.from);
    return norm(zone.from + width / 2);
  }
}
