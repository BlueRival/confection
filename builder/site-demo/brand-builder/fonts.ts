// The fonts that the brand builder offers for each use. A list holds only fonts that the build accepts for that use.
import { z } from 'zod';
import { cssStack } from '../../lib/engines/fonts.ts';
import { valueAt, withValues } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

/** What the brand uses a font for: headings, text, and code. */
export const FONT_USES = ['headings', 'body', 'plain'] as const;
export type FontUse = (typeof FONT_USES)[number];

export interface FontChoice {
  readonly family: string;
  /** The kind of the font in one or two words, such as "Slab serif". */
  readonly kind: string;
  readonly mono: boolean;
  /** The font as CSS names it, which draws its name in the list. */
  readonly css: string;
}

/** An option of a list of fonts, drawn in its own letters. */
export interface FontOption {
  readonly value: string;
  readonly label: string;
  readonly font: string;
}

export interface FontGroup {
  readonly group: string;
  readonly options: readonly FontOption[];
}

const fontsSchema = z.object({
  families: z.record(z.string(), z.object({ category: z.string(), system: z.boolean().default(false), fallback: z.array(z.string()) })),
  categoryWords: z.record(z.string(), z.string()),
});

/** What the builder calls the fonts whose characters all have the same width. The stock calls them by their term, which few visitors know. */
const ONE_WIDTH = 'Characters of equal width';

/** The fonts of the stock, by the text of its file fonts.json. */
export function fontsOf(text: string): readonly FontChoice[] {
  const { families, categoryWords } = fontsSchema.parse(JSON.parse(text));
  return Object.entries(families)
    .map(([family, { category, system, fallback }]) => ({
      family,
      kind: category === 'mono' ? ONE_WIDTH : (categoryWords[category] ?? category),
      mono: category === 'mono',
      css: cssStack(system ? fallback : [family, ...fallback]),
    }))
    .toSorted((a, b) => a.family.localeCompare(b.family, 'en'));
}

/** Text in a font where every letter has the same width reads badly, and code needs such a font. Headings can have any. */
const FITS: Readonly<Record<FontUse, (font: FontChoice) => boolean>> = {
  headings: () => true,
  body: ({ mono }) => !mono,
  plain: ({ mono }) => mono,
};

/** The fonts for one use, in groups by their kind: the kinds in the order of the alphabet, and the fonts of one width last. */
export function fontGroups(fonts: readonly FontChoice[], use: FontUse): readonly FontGroup[] {
  return [...Map.groupBy(fonts.filter(FITS[use]), ({ kind }) => kind)]
    .toSorted(([a, [first]], [b, [second]]) => Number(first?.mono) - Number(second?.mono) || a.localeCompare(b, 'en'))
    .map(([group, members]) => ({ group, options: members.map(({ family, css }) => ({ value: family, label: family, font: css })) }));
}

/** The brand file with the font of one use. A brand file that names one font names all three, so those it leaves out are written as the preview shows them. */
export function withFont(brand: Brand, [use, family]: readonly [FontUse, string], shown: Readonly<Record<FontUse, string>>): Brand {
  const others = FONT_USES.filter((other) => other !== use && valueAt(brand, `type.${other}`) === undefined);
  return withValues(brand, {
    [`type.${use}.category`]: undefined,
    [`type.${use}.family`]: family,
    ...Object.fromEntries(others.map((other) => [`type.${other}.family`, shown[other]])),
  });
}
