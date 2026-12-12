// The guidance of an item: what its file of guidance says to a person who decides whether and how to use the item. The file is Markdown beside the
// source of the item, with five sections. Each section is handed on as the Markdown it is written in. Decided here, without a file.
import { guidanceSchema } from '../../boundaries/library-description.ts';
import type { Guidance } from '../../boundaries/library-description.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';

/** How the name of a file of guidance ends. */
export const GUIDANCE_END = '.guidance.md';

/** The heading of each section, by its name in the description of the library. */
const HEADINGS: Readonly<Record<keyof Guidance, string>> = {
  whenToUse: 'When to use',
  whenNotToUse: 'When not to use',
  contentRules: 'Content rules',
  accessibility: 'Accessibility',
  relatedItems: 'Related items',
};

const EXPECTED = Object.values(HEADINGS).map((heading) => `"${heading}"`).join(', ');

/** The guidance in the text of the file `file`. `rename` gives a text of the source in the names of a config. Stops unless each section is there once, with text, and nothing else is. */
export function parseGuidance(text: string, file: string, rename: (text: string) => string): Guidance {
  const [before = '', ...parts] = rename(text).split(/^## (.+)$/m);
  // The parts are a heading and its text, in turn.
  const bodies = new Map(parts.flatMap((part, index) => (index % 2 === 0 ? [[part.trim(), (parts[index + 1] ?? '').trim()] as const] : [])));
  const sections = Object.entries(HEADINGS).map(([name, heading]) => [name, bodies.get(heading)]);
  const parsed = guidanceSchema.safeParse(Object.fromEntries(sections));
  const isExact = before.trim() === '' && parts.length === 2 * sections.length;
  if (!parsed.success || !isExact) throw new BuilderError(`${file} must have these sections, each once and with text, and nothing else: ${EXPECTED}`);
  return parsed.data;
}
