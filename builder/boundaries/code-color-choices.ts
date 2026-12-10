// What the library decides about the colors of code (stock/code-colors.json), the same for every config. The choice of the colors (services/syntax-colors.ts) is made from it and from the palette. This is its one definition.
import { z } from 'zod';
import { parsedJson } from '../pipeline/schemas.ts';

/** The name of the choices in the stock folder. */
export const CODE_COLOR_CHOICES_FILE = 'code-colors.json';

/** The kinds of code that take their color from a colored family. */
export const HUE_KINDS = ['keyword', 'string', 'number', 'tag', 'attribute', 'property', 'function'] as const;
export const hueKindSchema = z.enum(HUE_KINDS);
export type HueKind = z.infer<typeof hueKindSchema>;

/** The kinds of code that have a color, in the order the colors are listed. The comment and the punctuation take theirs from the neutral family. */
export const SYNTAX_KINDS = ['comment', 'keyword', 'string', 'number', 'tag', 'attribute', 'property', 'function', 'punctuation'] as const;
export const syntaxKindSchema = z.enum(SYNTAX_KINDS);
export type SyntaxKind = z.infer<typeof syntaxKindSchema>;

const kindsSchema = z.array(hueKindSchema).readonly();
const eachOnce = (kinds: readonly HueKind[]): boolean => kinds.length === HUE_KINDS.length && HUE_KINDS.every((kind) => kinds.includes(kind));

export const codeColorChoicesSchema = z
  .strictObject({
    /** The comment above the colors in the stylesheet. */
    comment: z.string().min(1),
    /** The least contrast against the surface for any color of code, and for the punctuation. */
    readable: z.number().min(1).max(21),
    punctuationReadable: z.number().min(1).max(21),
    /** Two kinds of one family differ in OKLCH lightness by at least this, or they share a color. */
    lightnessGap: z.number().min(0).max(1),
    /** The step of the neutral family that plain text has: the punctuation is quieter than it. */
    plainStep: z.string().regex(/^\d+$/),
    /** The kinds that take the primary family. */
    primary: kindsSchema,
    /** The kinds that take another family, in the order the families are handed out. */
    others: kindsSchema,
    /** The order in which the kinds take their steps. */
    order: kindsSchema,
    /** The kinds that stand next to each other in code, and so must differ most in hue. */
    neighbors: z.array(z.tuple([hueKindSchema, hueKindSchema]).readonly()).min(1).readonly(),
  })
  .refine((choices) => eachOnce([...choices.primary, ...choices.others]), 'every kind that has a hue is in primary or in others, once')
  .refine((choices) => eachOnce(choices.order), 'every kind that has a hue is in order, once')
  .readonly();
export type CodeColorChoices = z.infer<typeof codeColorChoicesSchema>;

/** The choices from the text of their file. A text that is not the choices stops the build with a message that names the file. */
export const parseCodeColorChoices = (text: string): CodeColorChoices => parsedJson(codeColorChoicesSchema, text, CODE_COLOR_CHOICES_FILE);
