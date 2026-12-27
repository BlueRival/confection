// The brands that the plain page is shown in, and the stylesheet that shows a built library in each. Everything a brand changes is in that one
// stylesheet (the tokens, the icons, the fonts), so one built library is checked in many brands without building it again.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { makeTheme, writeAll } from '../builder/make-theme.ts';
import type { Theme } from '../builder/make-theme.ts';
import { LIBRARY_SHEET, librarySheet } from '../builder/builders/styles/library-sheet.ts';
import { FONTS_FOLDER, FONTS_SHEET, fontFamiliesOf, writeFonts } from '../builder/builders/fonts/font-files.ts';
import { renamesOf } from '../builder/builders/prefix/rename-families.ts';
import type { Renames } from '../builder/builders/prefix/rename-families.ts';
import { TEMPLATE_FAMILIES } from '../builder/lib/engines/config.ts';
import { parseConfig } from '../builder/config/parse-config.ts';
import { STOCK_FOLDER } from '../builder/pipeline/stock-folder.ts';

const keys = (...colors: readonly string[]): object => ({ seeds: { from: 'keys', keys: colors.map((hex) => ({ hex })) } });
const fonts = (headings: string, body: string, plain: string) =>
  ({ headings: { family: headings }, body: { family: body }, plain: { family: plain } }) as const;

/**
 * The brands. The first two hold the ends of every control at once: no corners, the finest lines, no shadow, a black brand, and a narrow old-style
 * serif; then the roundest corners, the heaviest lines, the deepest shadow, a yellow and a pink, and the widest fonts. The other four are ordinary brands,
 * each unlike the others.
 */
export const BRANDS = {
  sharp: {
    color: { ...keys('#0A0A0A'), neutral: { tint: 'none' } },
    type: fonts('Cardo', 'Cardo', 'Atkinson Hyperlegible Mono'),
    shape: { corners: 0, lines: 'fine', containers: 'same', badges: 'same', elevation: 'flat' },
  },
  round: {
    color: { ...keys('#FFE600', '#FF2E93'), neutral: { tint: 'medium' } },
    type: fonts('Montserrat', 'Montserrat', 'Fira Code'),
    shape: { corners: 24, lines: 'strong', containers: 'rounder', badges: 'pill', elevation: 'layered' },
  },
  bank: { color: keys('#0B2545', '#B8860B'), type: fonts('Source Serif 4', 'Work Sans', 'JetBrains Mono'), shape: { corners: 4, lines: 'fine' } },
  clinic: { color: keys('#00857C', '#F26B4E'), type: fonts('Manrope', 'Manrope', 'JetBrains Mono'), shape: { corners: 12, containers: 'rounder' } },
  shop: { color: keys('#D7263D'), type: fonts('Aleo', 'DM Sans', 'Fira Code'), shape: { corners: 2, lines: 'strong', badges: 'same' } },
  software: { color: keys('#5B3DF5', '#14B8A6'), type: fonts('Poppins', 'Inter', 'JetBrains Mono'), shape: { corners: 8, elevation: 'layered' } },
} as const;
export type Brand = keyof typeof BRANDS;
/** The font families of a brand: for headings, for text and for code. */
export const familiesOf = (name: Brand): { readonly headings: string; readonly body: string; readonly plain: string } => {
  const { headings, body, plain } = BRANDS[name].type;
  return { headings: headings.family, body: body.family, plain: plain.family };
};
export const BRAND_NAMES: readonly Brand[] = z.array(z.enum(['sharp', 'round', 'bank', 'clinic', 'shop', 'software'])).parse(Object.keys(BRANDS));

// The stylesheet of a brand in the names of the built library. A brand names its color families after its own colors (its primary family may be
// `teal`), and the built library has the names of the config it was built with. So in the name of each custom property, each family of the brand
// takes the name that the built library has for the same job. The eight colors of a chart are no families: their names are the same in every library.
function inBuiltNames(css: string, brand: Renames, built: Renames): string {
  const names = new Map(TEMPLATE_FAMILIES.map((family) => [brand[family] ?? family, built[family] ?? family]));
  return css.replace(/--(?![a-z]+-color-chart-)[a-z0-9-]+/g, (property) =>
    property
      .split('-')
      .map((word) => names.get(word) ?? word)
      .join('-'),
  );
}

const propertiesOf = (css: string): ReadonlySet<string> => new Set([...css.matchAll(/(--[a-z0-9-]+):/g)].map(([, name = '']) => name));

// A property that the built library has and a brand has not would keep the look of the library, and no check would notice.
function refuseMissing(name: Brand, css: string, built: string): void {
  const has = propertiesOf(css);
  const missing = [...propertiesOf(built)].filter((property) => !has.has(property));
  if (missing.length > 0) {
    throw new Error(`The brand ${name} has no ${missing.join(', ')}`);
  }
}

/** Writes the stylesheets and the fonts of each brand, each in a folder of its own under `to`, in the names of the library as it is built without a config. */
export async function writeBrands(root: string, to: string): Promise<void> {
  const codeBlockSheet = path.join(root, 'src', 'components', 'content', 'code-block', 'code-block.css');
  const themeOf = (name: string, config: object): Promise<Theme> =>
    makeTheme(parseConfig(config), { work: path.join(to, '.tokens', name), codeBlockSheet, references: root });
  const built = await themeOf('built', {});
  const elements = fs.readFileSync(path.join(root, 'src', 'generated', 'elements.css'), 'utf8');
  const write = async (name: Brand): Promise<void> => {
    const { data, css, icons } = await themeOf(name, BRANDS[name]);
    const tokens = inBuiltNames(css, renamesOf(data), renamesOf(built.data));
    refuseMissing(name, tokens, built.css);
    const folder = path.join(to, name);
    writeFonts(fontFamiliesOf(data), path.join(STOCK_FOLDER, FONTS_FOLDER), folder);
    // The elements bring the tokens of the library as it is built. Those of the brand come after them, so they count.
    writeAll(
      folder,
      new Map([
        [LIBRARY_SHEET, librarySheet({ fonts: fs.readFileSync(path.join(folder, FONTS_SHEET), 'utf8'), elements: `${elements}\n${tokens}`, icons })],
      ]),
    );
  };
  await Promise.all(BRAND_NAMES.map(write));
}
