// The design tokens in the description of the library, and the other custom properties that its stylesheet sets: the colors of the palette, the colors of
// code, and the picture of the brand band. Together they are every custom property of the delivered tokens.css. All names are the names of the config.
import { z } from 'zod';
import { syntaxKindSchema } from './code-color-choices.ts';
import { tokenTypeSchema } from './token-tree.ts';

const textSchema = z.string().min(1);

/** A value in one theme: the CSS value itself, and the name of the token it points at, when it points at one. */
const themeValueSchema = z.object({ value: textSchema, alias: textSchema.optional() }).strict().readonly();

/** The parts of a text style, each of which is a token of its own. */
export const textStylePartSchema = z.enum([
  'font-family',
  'font-weight',
  'font-size',
  'letter-spacing',
  'line-height',
  'text-transform',
  'font-variant-numeric',
  'size-fluid',
]);

/** One token: a name of the `tokens` module and its custom property. */
export const describedTokenSchema = z
  .object({
    name: textSchema,
    property: textSchema,
    /** The type of the token. A part of a text style has the name of the part. */
    type: z.union([tokenTypeSchema.exclude(['typography']), textStylePartSchema]),
    /** What the token is for. A part of a text style has the description of the style. */
    description: textSchema,
    /** The text style that the token is a part of. */
    style: textSchema.optional(),
    /** The custom media query that a breakpoint gives its width to. */
    customMedia: textSchema.optional(),
    light: themeValueSchema,
    /** The dark theme has a description of its own when it is not that of the light theme, as for a scale that runs the other way. */
    dark: themeValueSchema.unwrap().extend({ description: textSchema.optional() }).readonly(),
  })
  .strict()
  .readonly();
export type DescribedToken = z.infer<typeof describedTokenSchema>;

const palettePartsSchema = z.object({ background: textSchema, foreground: textSchema, border: textSchema, icon: textSchema }).strict().readonly();
/** A color of the palette, by the name that the setting `color` takes. The custom property of a part is `--<prefix>-palette-<name>-<part>`. */
export const paletteColorSchema = z.object({ name: textSchema, light: palettePartsSchema, dark: palettePartsSchema }).strict().readonly();
export type PaletteColor = z.infer<typeof paletteColorSchema>;

/** The color of one kind of code in the code block. */
export const codeColorSchema = z
  .object({ kind: syntaxKindSchema, property: textSchema, light: themeValueSchema, dark: themeValueSchema })
  .strict()
  .readonly();
export type CodeColor = z.infer<typeof codeColorSchema>;

/** The picture of the brand band, which is the same in both themes. */
export const bandImageSchema = z.object({ property: textSchema, value: textSchema }).strict().readonly();
export type BandImage = z.infer<typeof bandImageSchema>;

/** What the description of the library says of its custom properties. A config with no brand band has no picture of it. */
export const customPropertyFields = {
  tokens: z.array(describedTokenSchema).min(1).readonly(),
  palette: z.array(paletteColorSchema).readonly(),
  codeColors: z.array(codeColorSchema).min(1).readonly(),
  bandImage: bandImageSchema.optional(),
};

/**
 * A token that the stylesheets of an item read: how many times, and the CSS properties they use it for, the most frequent first. A token has no CSS property when
 * it is only the value of a custom property that another stylesheet reads.
 */
export const tokenUseSchema = z
  .object({ name: textSchema, uses: z.int().min(1), properties: z.array(textSchema).readonly() })
  .strict()
  .readonly();
export type TokenUse = z.infer<typeof tokenUseSchema>;
