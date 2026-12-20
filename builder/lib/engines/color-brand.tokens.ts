// Writes the token file of the brand colors: the colors of the brand, the stops of the band, the ink, and the colors of an official site.
import { colorToken } from './color.ts';
import { brandColorExtensions } from '../brand-color-words.ts';
import type { TokenTree } from '../../boundaries/token-tree.ts';
import type { NormalizedConfig } from './config.ts';
import { descriptions, stopLead } from './descriptions.ts';
import type { Registry } from './registry.ts';
import { filled } from '../../boundaries/filled.ts';

function spectrumTokens(band: NormalizedConfig['band'], registry: Registry): TokenTree {
  return Object.fromEntries(
    band.stops.flatMap((stop, i) => {
      if (stop.ref) {
        return [];
      }
      const tail = band.description ? `, ${band.description}` : '';
      return [[i + 1, colorToken(stop.hex, `${stopLead(band, i, registry)}${tail}.`)]];
    }),
  );
}

// The words a brand gives a color (title, role, summary) travel with its token, for the pages and the files that say what the color is for.
function brandColorTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  return Object.fromEntries(
    cfg.brand.map((b) => [
      b.name,
      colorToken(b.hex, b.description ?? filled(descriptions(registry).brandColor, { name: b.name }), brandColorExtensions(cfg.prefix, b)),
    ]),
  );
}

function inkTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  if (!cfg.ink || cfg.ink.inBrand) {
    return {};
  }
  return { ink: colorToken(cfg.ink.hex, cfg.ink.description ?? descriptions(registry).ink) };
}

function officialTokens(cfg: NormalizedConfig, registry: Registry): TokenTree {
  if (cfg.official.length === 0) {
    return {};
  }
  return {
    official: Object.fromEntries(
      cfg.official.map((o) => [o.name, colorToken(o.hex, o.description ?? filled(descriptions(registry).official, { name: o.name }))]),
    ),
  };
}

export function brandFile(cfg: NormalizedConfig, registry: Registry): TokenTree {
  const spectrum = spectrumTokens(cfg.band, registry);
  return {
    color: {
      brand: {
        ...brandColorTokens(cfg, registry),
        ...inkTokens(cfg, registry),
        ...(Object.keys(spectrum).length > 0 ? { spectrum } : {}),
        ...officialTokens(cfg, registry),
      },
    },
  };
}
