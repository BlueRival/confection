// The words a brand gives a brand color, besides its description: its title, its label, the role it has, and a shorter summary of it. The token of the color carries
// them in its extensions under the prefix of the system (`$extensions.<prefix>` of color-brand.tokens.json), the token step of the engines writes them there, and the
// pages and the agent files read them from there, so a color says the same thing everywhere. This is the one place that states which words, where they are, and how a
// card or a line of a file picks among them.
import { z } from 'zod';
import { parsed } from '../pipeline/schemas.ts';

/** The words of a brand color that its token carries. Every one is optional: a brand that wrote none has a token with no extensions. */
export const brandColorWordsSchema = z.object({ title: z.string().optional(), label: z.string().optional(), role: z.string().optional(), summary: z.string().optional() }).readonly();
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

/** The words of a token, out of its `$extensions`. A token with no entry of the system has no words. A word that is not text is an error that names the color. */
export function brandColorWordsOf(extensions: unknown, prefix: string, color: string): BrandColorWords {
  const own = typeof extensions === 'object' && extensions !== null ? (extensions as Record<string, unknown>)[prefix] : undefined;
  return parsed(brandColorWordsSchema, own ?? {}, `The words of the brand color ${color} ($extensions.${prefix})`);
}

/** What a color is called: its title, else its label, else `fallback` (its name). */
export const colorTitle = (words: BrandColorWords, fallback: string): string => said(words.title) || said(words.label) || fallback;

/**
 * The sentences a color shows of what it is for: its role, then its summary. A sentence is shown once, so a summary that repeats the role is left out, and so is any
 * sentence in `shown`, the ones the card has already. The text is the brand's own, as given.
 */
export function colorSentences(words: BrandColorWords, shown: readonly string[] = []): string[] {
  const seen = new Set(shown.map(said));
  const sentences: string[] = [];
  for (const text of [words.role, words.summary]) {
    const sentence = said(text);
    if (sentence === '' || seen.has(sentence)) continue;
    seen.add(sentence);
    sentences.push(sentence);
  }
  return sentences;
}

/**
 * The one line a card of a brand color shows of what the color is for: its role, else its description, else its summary. A card shows one of them and never two, because the
 * three are written about the same color and read as one sentence said again. An empty string when the color has none.
 */
export const colorLine = (words: BrandColorWords, description: string): string => said(words.role) || said(description) || said(words.summary);
