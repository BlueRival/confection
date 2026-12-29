// The exact colors that a brand states in color.palette, and the few that follow from one of them: under the pointer, while pressed, as a link.
import { z } from 'zod';
import { PALETTE_COLORS } from '../../config/names.ts';
import { blend, contrast } from './color.ts';
import { ownInk } from './own-ink.ts';

const MIN_TEXT = 4.5;

const nameSchema = z.enum(PALETTE_COLORS);
type StatedName = z.infer<typeof nameSchema>;
/** The colors that a brand states for one theme, each a 6-digit hex. */
export const statedPaletteSchema = z.partialRecord(nameSchema, z.string()).readonly();
export type StatedPalette = z.infer<typeof statedPaletteSchema>;

/** What a stated color is read with: the palette of the theme, the light and the dark text that a fill can have, and how strongly a state tints. */
export interface StatedFrom {
  readonly palette: StatedPalette;
  readonly inks: readonly [light: string, dark: string];
  readonly alphas: { readonly hover: number; readonly pressed: number };
}

type Use = (hex: string, from: StatedFrom & { readonly name: StatedName }) => string | undefined;

/**
 * The text on a stated color: the one that the brand states for the main color, or the more readable of the light and the dark one. A brand whose
 * own main button has less contrast than text needs gets the ink of that button where it reaches as much (see ownInk).
 */
const textOn = (hex: string, { name, palette, inks }: Parameters<Use>[1]): string => {
  const [light, dark] = inks;
  const readable = contrast(light, hex) >= contrast(dark, hex) ? light : dark;
  const own = { light, dark, none: readable }[ownInk(palette, inks, [hex]) ?? 'none'];
  return (name === 'primary' ? palette.onPrimary : undefined) ?? own;
};

// The color of the text tints the fill. Where that would make the text hard to read, the opposite color tints it, which makes it easier to read.
const tinted =
  (state: 'hover' | 'pressed'): Use =>
  (hex, from) => {
    const text = textOn(hex, from);
    const own = blend(text, from.alphas[state], hex);
    const opposite = contrast('#FFFFFF', text) < contrast('#000000', text) ? '#000000' : '#FFFFFF';
    return contrast(text, own) >= MIN_TEXT ? own : blend(opposite, from.alphas[state], hex);
  };

const isReadable = (hex: string, { palette }: StatedFrom): boolean =>
  [palette.page, palette.surface, palette.raised, palette.quiet].every((under) => under === undefined || contrast(hex, under) >= MIN_TEXT);

const asText: Use = (hex, from) => (isReadable(hex, from) ? hex : undefined);

// A link under the pointer turns toward the color of the text beside it, which is always the more readable of the two.
const asTextHover: Use = (hex, from) => (isReadable(hex, from) ? blend(from.palette.text ?? hex, 0.3, hex) : undefined);

const USES: ReadonlyMap<string | undefined, Use> = new Map<string | undefined, Use>([
  [undefined, (hex) => hex],
  ['hover', tinted('hover')],
  ['pressed', tinted('pressed')],
  ['on', textOn],
  ['text', asText],
  ['text-hover', asTextHover],
]);

/** The color that a word of the role table names (`page`, `primary.hover`), or nothing when the brand does not state it or it cannot serve that use. */
export function statedColor(word: string, from: StatedFrom): string | undefined {
  const [name, use] = word.split('.');
  const role = nameSchema.safeParse(name);
  const apply = USES.get(use);
  if (!role.success || apply === undefined) {
    throw new Error(`Unknown palette color in the semantic role table: ${word}`);
  }
  const hex = from.palette[role.data];
  return hex === undefined ? undefined : apply(hex, { ...from, name: role.data });
}
