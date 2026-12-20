// The words a brand gives a brand color, besides its description: its title, its label, the role it has, and a shorter summary of it. The token of the color carries
// them in its extensions under the prefix of the system (`$extensions.<prefix>` of color-brand.tokens.json), the token step of the engines writes them there.
// This is the one place that states which words, and where they are.
import { z } from 'zod';

/** The words of a brand color that its token carries. Every one is optional: a brand that wrote none has a token with no extensions. */
export const brandColorWordsSchema = z
  .object({ title: z.string().optional(), label: z.string().optional(), role: z.string().optional(), summary: z.string().optional() })
  .readonly();
export type BrandColorWords = z.infer<typeof brandColorWordsSchema>;

const WORDS = ['title', 'label', 'role', 'summary'] as const;

// Text that says something: blank space alone does not.
const said = (text: string | undefined): string => (typeof text === 'string' ? text.trim() : '');

/**
 * The extensions of the token of a color, out of the color as the config gives it: the words it gives, under the prefix of the system. A color that gives none has no
 * extensions, so the token of a brand that wrote none is the token it always was.
 */
export function brandColorExtensions(prefix: string, color: Readonly<Record<string, unknown>>): Record<string, BrandColorWords> | undefined {
  const given = WORDS.flatMap((key) => {
    const text = color[key];
    return typeof text === 'string' && said(text) !== '' ? [[key, text] as const] : [];
  });
  return given.length === 0 ? undefined : { [prefix]: Object.fromEntries(given) };
}
