// The word a brand gives a brand color besides its description: its label. The token of the color carries it in its extensions under the prefix of the system (`$extensions.<prefix>` of color-brand.tokens.json), the token step of the engines writes it there.
// This is the one place that states which word, and where it is.
import { z } from 'zod';

/** The words of a brand color that its token carries. A brand that wrote none has a token with no extensions. */
export const brandColorWordsSchema = z.object({ label: z.string().optional() }).readonly();
export type BrandColorWords = z.infer<typeof brandColorWordsSchema>;

/** The extensions of the token of a color: its label, under the prefix of the system. A color with no label, or with a blank one, has none. */
export function brandColorExtensions(prefix: string, { label = '' }: BrandColorWords): Record<string, BrandColorWords> | undefined {
  return label.trim() === '' ? undefined : { [prefix]: { label } };
}
