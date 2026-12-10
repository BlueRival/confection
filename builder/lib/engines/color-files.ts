// Writes the primitive color files: the ramps and the brand colors.
import { z } from 'zod';
import { dtcgColor } from './color.mjs';
import { GRADES, TARGET_Y, colorRamp, neutralRamp } from './ramps.mjs';
import { brandColorExtensions } from '../brand-color-words.ts';
import type { Token, TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';
import { descriptions, stopLead } from './descriptions.ts';
import type { Registry } from './registry.mjs';
import { filled } from '../../boundaries/filled.ts';

/** The ramps of the families: the hex of each grade, by grade, for each family by its name. */
const rampsSchema = z.record(z.string(), z.record(z.string(), z.string()));
type Ramps = z.infer<typeof rampsSchema>;

const title = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

function colorToken(hex: string, description: string, extensions?: Token['$extensions']): Token {
  return { $type: 'color', $value: dtcgColor(hex), $description: description, ...(extensions ? { $extensions: extensions } : {}) };
}

// Hex of the brand color of that name, or the anchor of the family of that name when there is none.
function hueSource(cfg: NormalizedConfig, name: string | undefined): string {
  const brand = cfg.brand.find((b) => b.name === name);
  if (brand) return brand.hex;
  const family = cfg.families.find((f) => f.name === name);
  if (family?.anchor) return family.anchor;
  throw new Error(`config.color.neutral.hueFrom: ${name} has no brand color and no anchor`);
}

function colorFamilyRamp(family: NormalizedConfig['families'][number]): Ramps[string] {
  const anchor = family.anchor ?? family.brandHex;
  if (anchor === undefined) throw new Error(`config.color.families: family ${family.name} has no anchor and no brand color of that name`);
  return colorRamp(anchor);
}

function familyRamp(cfg: NormalizedConfig, family: NormalizedConfig['families'][number]): Ramps[string] {
  if (family.name !== cfg.neutral.name) return colorFamilyRamp(family);
  if (cfg.neutral.hueFrom === family.name) throw new Error('config.color.neutral.hueFrom: the neutral family cannot take its hue from itself');
  return neutralRamp(cfg.neutral.hueHex ?? hueSource(cfg, cfg.neutral.hueFrom), cfg.neutral.tint);
}

// Returns { family name: { grade: hex } } for the 8 families, in config order.
export function buildRamps(cfg: NormalizedConfig): Ramps {
  return Object.fromEntries(cfg.families.map((family) => [family.name, familyRamp(cfg, family)]));
}

function rampTokens(family: NormalizedConfig['families'][number], ramp: Ramps[string], registry: Registry): TokenTree {
  return Object.fromEntries(
    GRADES.map((g) => [g, colorToken(ramp[g] ?? '', filled(descriptions(registry).rampGrade, { family: title(family.name), grade: g, luminance: TARGET_Y[g] ?? '' }))]),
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
function spectrumTokens(band: NormalizedConfig['band'], registry: Registry): TokenTree {
  return Object.fromEntries(
    band.stops.flatMap((stop, i) => {
      if (stop.ref) return [];
      const tail = band.description ? `, ${band.description}` : '';
      return [[i + 1, colorToken(stop.hex, `${stopLead(band, i, registry)}${tail}.`)]];
    }),
  );
}

// The words a brand gives a color (title, role, summary) travel with its token, for the pages and the files that say what the color is for.
function brandColorTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  return Object.fromEntries(cfg.brand.map((b) => [b.name, colorToken(b.hex, b.description ?? filled(descriptions(registry).brandColor, { name: b.name }), brandColorExtensions(cfg.prefix, b))]));
}

function inkTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  if (!cfg.ink || cfg.ink.inBrand) return {};
  return { ink: colorToken(cfg.ink.hex, cfg.ink.description ?? descriptions(registry).ink) };
}

function officialTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  if (cfg.official.length === 0) return {};
  return { official: Object.fromEntries(cfg.official.map((o) => [o.name, colorToken(o.hex, o.description ?? filled(descriptions(registry).official, { name: o.name }))])) };
}

export function brandFile(cfg: NormalizedConfig, registry: Registry): TokenTree {
  const spectrum = spectrumTokens(cfg.band, registry);
  return { color: { brand: { ...brandColorTokens(cfg, registry), ...inkTokens(cfg, registry), ...(Object.keys(spectrum).length > 0 ? { spectrum } : {}), ...officialTokens(cfg, registry) } } };
}
