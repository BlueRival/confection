// Writes the token file of the color ramps: every grade of every color family.
import { known } from '../../pipeline/known.ts';
import { z } from 'zod';
import { colorToken } from './color.ts';
import { GRADES, TARGET_Y, colorRamp, neutralRamp } from './ramps.ts';
import type { TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';
import { descriptions } from './descriptions.ts';
import type { Registry } from './registry.ts';
import { filled } from '../../boundaries/filled.ts';

/** The ramps of the families: the hex of each grade, by grade, for each family by its name. */
const rampsSchema = z.record(z.string(), z.record(z.string(), z.string()));
type Ramps = z.infer<typeof rampsSchema>;

const title = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

// Hex of the brand color of that name, or the anchor of the family of that name when there is none.
function hueSource(cfg: NormalizedConfig, name: string | undefined): string {
  // The ramps of the other families are made first, and each of those needs a brand color or an anchor, so one is there.
  const hex = cfg.brand.find((b) => b.name === name)?.hex ?? cfg.families.find((f) => f.name === name)?.anchor;
  return known(hex, `config.color.neutral.hueFrom: ${name} has no brand color and no anchor`);
}

function colorFamilyRamp(cfg: NormalizedConfig, family: NormalizedConfig['families'][number]): Ramps[string] {
  // The config refuses a family other than the neutral one, the last, that has neither, so one is there.
  return colorRamp(
    known(family.anchor ?? family.brandHex, `config.color.families: family ${family.name} has no anchor and no brand color of that name`),
    cfg.ramp,
  );
}

function familyRamp(cfg: NormalizedConfig, family: NormalizedConfig['families'][number]): Ramps[string] {
  if (family.name !== cfg.neutral.name) {
    return colorFamilyRamp(cfg, family);
  }
  if (cfg.neutral.hueFrom === family.name) {
    throw new Error('config.color.neutral.hueFrom: the neutral family cannot take its hue from itself');
  }
  return neutralRamp(cfg.neutral.hueHex ?? hueSource(cfg, cfg.neutral.hueFrom), cfg.neutral.tint);
}

// Returns { family name: { grade: hex } } for the 8 families, in config order.
export function buildRamps(cfg: NormalizedConfig): Ramps {
  return Object.fromEntries(cfg.families.map((family) => [family.name, familyRamp(cfg, family)]));
}

function rampTokens(family: NormalizedConfig['families'][number], ramp: Ramps[string], registry: Registry): TokenTree {
  return Object.fromEntries(
    GRADES.map((g) => [
      g,
      colorToken(ramp[g] ?? '', filled(descriptions(registry).rampGrade, { family: title(family.name), grade: g, luminance: TARGET_Y[g] ?? '' })),
    ]),
  );
}

export function rampsFile(cfg: NormalizedConfig, ramps: Ramps, registry: Registry): TokenTree {
  return {
    color: {
      white: colorToken('#FFFFFF', descriptions(registry).white),
      black: colorToken('#000000', descriptions(registry).black),
      ...Object.fromEntries(cfg.families.map((family) => [family.name, rampTokens(family, ramps[family.name] ?? {}, registry)])),
    },
  };
}

// The hex stops of the band become brand tokens named by their position. A stop that points to a brand color
// has no token of its own.
