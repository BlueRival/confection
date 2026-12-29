// What the brand builder shows for a brand file: the stylesheets of its theme for a library that is already built, and what the form says beside its fields.
// It runs in a browser: the stock comes as text, and the colors of a logo come from the picture that the visitor chose.
import { formatsText } from '../../config/formats.ts';
import { problemsOf } from '../../config/problems.ts';
import type { Problem } from '../../config/problems.ts';
import { configSchema } from '../../config/schema.ts';
import type { Config } from '../../config/schema.ts';
import { inBuiltNames } from '../../builders/prefix/in-built-names.ts';
import { renamesOf } from '../../builders/prefix/rename-families.ts';
import type { ReadLogo } from '../../lib/engines/derive.ts';
import { registryFrom } from '../../lib/engines/registry.ts';
import { messageOf } from '../../pipeline/builder-error.ts';
import { SOURCE_PREFIX, themeOf } from '../../theme.ts';
import type { Theme, ThemeSource } from '../../theme.ts';
import { z } from 'zod';
import type { Brand } from './brand-file.ts';
import { colorList, OTHER_USES, scalesSchema } from './color-list.ts';
import type { StripName } from './field-types.ts';
import { describeColor, HARMONY_STEP, harmonyColor } from '../../lib/engines/harmony.ts';
import type { Harmony } from '../../lib/engines/harmony.ts';
import { Zones } from '../../lib/engines/hue-zones.ts';

/** The files of the stock by their path, and the stylesheet of the code block. */
export const stockTextSchema = z.object({ files: z.record(z.string(), z.string()), codeBlockCss: z.string() }).readonly();
export type StockText = z.infer<typeof stockTextSchema>;

/** What the brand uses a font for. */
export type FontUse = 'headings' | 'body' | 'plain';

export interface NamedColor {
  readonly name: string;
  readonly hex: string;
}

export interface Preview {
  readonly css: string;
  readonly icons: string;
  /** The text of data-formats on the page. */
  readonly formats: string;
  readonly mode: 'light' | 'dark';
  /** The eight color families, the primary one first and the gray one last, each with the color it is made from. */
  readonly families: readonly NamedColor[];
  /** The colors of the brand in the two modes, each color once with what the library uses it for. */
  readonly colors: Readonly<Record<'light' | 'dark', ListOfColors>>;
  /** The names of the three fonts of the brand. */
  readonly fonts: Readonly<Record<FontUse, string>>;
  /** Rows of colors that show what a setting does. */
  readonly strips: Readonly<Record<StripName, readonly string[]>>;
  /** The colors that each harmony leads to, one for each way around the color wheel, or a single one when both lead to the same. */
  readonly ways: Readonly<Record<string, readonly NamedColor[]>>;
  /** The color of each setting of color.palette in the two modes, stated or made. */
  readonly palette: Readonly<Record<'light' | 'dark', Readonly<Record<string, string>>>>;
}

export type ListOfColors = ReturnType<typeof colorList>;

export type PreviewResult = { readonly preview: Preview } | { readonly problems: readonly Problem[] };

/** The token that shows each setting of color.palette. */
const SHOWN_BY: Readonly<Record<string, string>> = {
  page: 'color.background.canvas',
  surface: 'color.background.surface',
  raised: 'color.background.surface-raised',
  quiet: 'color.background.surface-subtle',
  brand: 'color.background.brand',
  text: 'color.text.primary',
  mutedText: 'color.text.secondary',
  line: 'color.border.container',
  outline: 'color.control.border',
  primary: 'color.action.primary.background',
  onPrimary: 'color.action.primary.text',
  selected: 'color.state.selected',
  accent: 'color.action.accent.background',
  success: 'color.status.success.solid',
  warning: 'color.status.warning.solid',
  error: 'color.status.error.solid',
  info: 'color.status.info.solid',
};

const family = z.object({ family: z.string() });
const dataSchema = z.object({
  fam: z.record(z.string(), z.object({ name: z.string() })),
  hex: z.object({ color: scalesSchema }),
  families: z.record(z.string(), z.string()),
  fonts: z.object({ display: family, text: family, mono: family }),
});

const scaleSchema = z.record(z.string(), z.string());
/** The grays in the names of the stock, and the middle of their scale, which stands for the family. */
const GRAYS = 'slate';
const MIDDLE = '50';

function familiesOf(theme: Theme): readonly NamedColor[] {
  const { fam, hex } = dataSchema.parse(theme.data);
  const stated = scaleSchema.parse(hex.color['brand']);
  const grays = scaleSchema.parse(hex.color[GRAYS]);
  return Object.values(fam).map(({ name }) => ({ name, hex: stated[name] ?? grays[MIDDLE] ?? '' }));
}

function fontsOf(theme: Theme): Preview['fonts'] {
  const { display, text, mono } = dataSchema.parse(theme.data).fonts;
  return { headings: display.family, body: text.family, plain: mono.family };
}

type Tokens = Theme['outputs']['light'];

const valuesOf = (tokens: Tokens, shownBy: Readonly<Record<string, string>>): Readonly<Record<string, string>> =>
  Object.fromEntries(Object.entries(shownBy).map(([setting, token]) => [setting, String(tokens[token] ?? '')]));

const paletteOf = (tokens: Tokens): Readonly<Record<string, string>> => valuesOf(tokens, SHOWN_BY);

/** The colors that a brand file states as its own, in its order. The colors of a logo are not in the file. */
function statedIn({ seeds, brand = [], families = [] }: Config['color']): readonly string[] {
  const stated = [...(seeds?.keys ?? []).map(({ hex }) => hex), ...brand.map(({ hex }) => hex), ...families.map(({ anchor }) => anchor)];
  return stated.filter((hex) => hex !== undefined).map((hex) => hex.toUpperCase());
}

function colorsOf(theme: Theme, config: Config): Preview['colors'] {
  const { hex, families: renamed } = dataSchema.parse(theme.data);
  const facts = { families: familiesOf(theme), stated: statedIn(config.color), scales: hex.color, renamed };
  const listOf = (tokens: Tokens): ListOfColors => colorList({ ...facts, palette: { ...paletteOf(tokens), ...valuesOf(tokens, OTHER_USES) } });
  return { light: listOf(theme.outputs.light), dark: listOf(theme.outputs.dark) };
}

function stripsOf(theme: Theme, { harmony }: Config['color']): Preview['strips'] {
  const { fam, hex, families: renamed } = dataSchema.parse(theme.data);
  const stated = scaleSchema.parse(hex.color['brand']);
  const nameOf = (role: string): string => fam[role]?.name ?? '';
  const scaleOf = (role: string): readonly string[] => {
    const [, scale] = Object.entries(hex.color).find(([key]) => key !== 'brand' && (renamed[key] ?? key) === nameOf(role)) ?? [];
    return typeof scale === 'object' ? Object.values(scaleSchema.parse(scale)) : [];
  };
  const second = harmony === undefined ? [] : [stated[nameOf('primary')] ?? '', stated[nameOf('accent')] ?? ''];
  return { second, main: scaleOf('primary'), grays: scaleOf('neutral') };
}

const HARMONIES = Object.keys(HARMONY_STEP).filter((name): name is Harmony => name in HARMONY_STEP);

function waysOf(main: string, zones: Zones): Preview['ways'] {
  const named = (hex: string): NamedColor => ({ name: zones.of(describeColor(hex).h).name, hex });
  const ways = HARMONIES.map((harmony) => {
    const hexes = [harmonyColor(main, harmony, 'clockwise'), harmonyColor(main, harmony, 'counterclockwise')];
    return [harmony, [...new Set(hexes)].map(named)] as const;
  });
  return Object.fromEntries(ways);
}

// A message of the engines starts with the path of the setting it is about: "config.type.body.family: ...".
function problemOf(message: string): Problem {
  const [, path = '', text = message] = /^config\.([A-Za-z0-9.]+): (.*)$/su.exec(message) ?? [];
  return { path, message: text };
}

/** Makes the previews of brand files, for a library that was built from the config `{}`. */
export function previewsWith(stock: StockText): (brand: Brand, colorsOfLogo?: ReadLogo) => PreviewResult {
  const registry = registryFrom((name) => {
    const text = stock.files[name];
    if (text === undefined) {
      throw new Error(`The stock has no file ${name}.`);
    }
    return text;
  });
  const zones = new Zones(registry);
  const source: ThemeSource = { registry, codeBlockCss: stock.codeBlockCss };
  const built = renamesOf(themeOf(configSchema.parse({}), source).data);

  const previewOf = (config: Config, colorsOfLogo?: ReadLogo): Preview => {
    // The built library has the names of the source, whatever prefix the brand file gives to its own.
    const theme = themeOf({ ...config, prefix: SOURCE_PREFIX }, colorsOfLogo ? { ...source, colorsOfLogo } : source);
    const families = familiesOf(theme);
    return {
      css: inBuiltNames(theme.css, renamesOf(theme.data), built),
      icons: theme.icons,
      formats: formatsText(config.formats),
      mode: config.theme.default,
      families,
      strips: stripsOf(theme, config.color),
      ways: waysOf(families[0]?.hex ?? '', zones),
      colors: colorsOf(theme, config),
      fonts: fontsOf(theme),
      palette: { light: paletteOf(theme.outputs.light), dark: paletteOf(theme.outputs.dark) },
    };
  };

  return (brand, colorsOfLogo) => {
    const read = configSchema.safeParse(brand, { reportInput: true });
    if (!read.success) {
      return { problems: problemsOf(read.error.issues) };
    }
    try {
      return { preview: previewOf(read.data, colorsOfLogo) };
    } catch (error) {
      return { problems: [problemOf(messageOf(error))] };
    }
  };
}
