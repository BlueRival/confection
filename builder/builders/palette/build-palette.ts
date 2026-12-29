// The palette step of the library: it makes the palette colors (the values of the `color` setting of tag, avatar and legend) from the ramps and the
// meaning colors of a config. This file is the edge that reads the data of the token engines. What the palette is, is decided in palette-rules.ts.
import { z } from 'zod';
import type { PaletteColor } from '../../boundaries/token-description.ts';
import { PALETTE_CHOICES_FILE, parsePaletteChoices } from '../../boundaries/palette-choices.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import type { Mode } from '../../services/token-values.ts';
import { choosePalette, paletteCss } from './palette-rules.ts';
import type { HexOf, Palette, Resolved } from './palette-rules.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

/** The roles whose families are the hues of the palette, in the order of its names. */
const PALETTE_ROLES = ['error', 'primary', 'visited', 'success', 'warning', 'accent', 'info', 'neutral'] as const;
const PARTS = ['background', 'foreground', 'border', 'icon'] as const;

const family = z.object({ name: z.string() });
const colorTree = z.record(z.string(), z.json());
// What this step reads from the data of the engines: the family of each role, the ramps, and the colors of each theme.
const engineDataSchema = z.object({
  fam: z.object({ error: family, primary: family, visited: family, success: family, warning: family, accent: family, info: family, neutral: family }),
  // The ramps, by the name that the source of the library gives each family.
  hex: colorTree,
  // The families that a config names differently: the name in the source, then the name in the config.
  families: z.record(z.string(), z.string()),
  hexLight: colorTree,
  hexDark: colorTree,
  theme: z.object({ default: z.enum(['light', 'dark']) }),
});
type EngineData = z.infer<typeof engineDataSchema>;

// The value at a token path in a tree of colors, or nothing when the tree does not hold the path.
function valueOrNothing(tree: z.infer<typeof colorTree>, tokenPath: string): string | undefined {
  let node: JsonValue | undefined = tree;
  for (const key of tokenPath.split('.')) {
    if (typeof node !== 'object' || node === null || Array.isArray(node)) {
      return undefined;
    }
    node = Reflect.get(node, key);
  }
  return typeof node === 'string' ? node : undefined;
}

// The path of a ramp color as the ramps name it: the family by its name in the source of the library.
function rampPath(tokenPath: string, families: EngineData['families']): string {
  const [group, name, ...rest] = tokenPath.split('.');
  const sourceName = Object.keys(families).find((key) => families[key] === name);
  return [group, sourceName ?? name, ...rest].join('.');
}

// A color of a theme is read from the colors of that theme first, then from the ramps, which are the same in both themes.
const hexOfData =
  (data: EngineData): HexOf =>
  (mode: Mode, tokenPath: string) => {
    const found =
      valueOrNothing(mode === 'light' ? data.hexLight : data.hexDark, tokenPath) ?? valueOrNothing(data.hex, rampPath(tokenPath, data.families));
    if (found === undefined) {
      throw new BuilderError(`The palette needs the color ${tokenPath}, and the tokens do not have it`);
    }
    return found;
  };

/** What the palette step makes: the rules for a page, the rules for a shadow root, the names it offers with their colors, and the names of the primary and the neutral family. */
export interface PaletteOutput {
  readonly css: string;
  readonly shadowCss: string;
  readonly offered: readonly string[];
  /** The offered names that have the color of a meaning of their own family: none when the kept steps of stock/palette.json are right. */
  readonly clashes: readonly string[];
  readonly colors: readonly PaletteColor[];
  readonly primary: string;
  readonly neutral: string;
}

// Inside a shadow root the rules of the page do not match, and its custom properties do. One rule for each name maps them to the four properties that
// the stylesheets of the elements read.
const shadowRules = (offered: readonly string[], prefix: string): string =>
  offered
    .map((name) => `[data-color="${name}"]{${PARTS.map((part) => `--${prefix}-palette-${part}:var(--${prefix}-palette-${name}-${part})`).join(';')}}`)
    .join('\n');

const partsOf = ({ background, foreground, border, icon }: Resolved) => ({ background, foreground, border, icon });

// The colors of every name in both themes. The palette has its names in the same order in each.
function colorsOf({ rules }: Palette): PaletteColor[] {
  const dark = new Map(rules.dark.map(({ name, colors }) => [name, colors]));
  return rules.light.map(({ name, colors }) => {
    const inDark = dark.get(name);
    if (inDark === undefined) {
      throw new BuilderError(`The dark theme has no palette color ${name}`);
    }
    return { name, light: partsOf(colors), dark: partsOf(inDark) };
  });
}

/** The palette of a config. `data` is the data that generateTokens gives back, and `choicesText` is the text of stock/palette.json. */
export function buildPalette(data: JsonValue, { prefix, choicesText }: { readonly prefix: string; readonly choicesText: string }): PaletteOutput {
  const engine = engineDataSchema.parse(data);
  const choices = parsePaletteChoices(choicesText);
  const hues = PALETTE_ROLES.map((role) => engine.fam[role].name);
  const roles = Object.fromEntries(PALETTE_ROLES.map((role) => [role, engine.fam[role].name]));
  const palette = choosePalette(hues, { hexOf: hexOfData(engine), neutral: engine.fam.neutral.name, roles, choices });
  return {
    css: paletteCss(palette, { prefix, header: choices.header, theme: engine.theme.default }),
    shadowCss: shadowRules(palette.offered, prefix),
    offered: palette.offered,
    clashes: palette.clashes,
    colors: colorsOf(palette),
    primary: engine.fam.primary.name,
    neutral: engine.fam.neutral.name,
  };
}

export { PALETTE_CHOICES_FILE };
