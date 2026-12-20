// The guidance of an item: what its file of guidance says to a person who decides whether and how to use the item. The file is Markdown beside the
// source of the item, with five sections. Each section is handed on as the Markdown it is written in. Decided here, without a file. A file with
// a problem never stops the build: its item has no guidance, and check-guidance.ts lists every problem of every file afterwards.
import { guidanceSchema } from '../../boundaries/library-description.ts';
import type { Guidance } from '../../boundaries/library-description.ts';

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

/** A section as it is written: its heading and its text. */
interface Section {
  readonly heading: string;
  readonly body: string;
}

/** The sections of a text in their order, and whether there is text before the first one. */
function split(text: string): { readonly isPreceded: boolean; readonly sections: readonly Section[] } {
  const isSection = (part: string): boolean => part.startsWith('## ');
  // A new line before and after the text, so the first heading starts a part like the others and the last one ends like the others.
  const parts = `\n${text}\n`.split(/^(?=## )/m);
  const sections = parts
    .filter(isSection)
    .map((part) => ({ heading: part.slice(3, part.indexOf('\n')).trim(), body: part.slice(part.indexOf('\n')).trim() }));
  return { isPreceded: parts.some((part) => !isSection(part) && part.trim() !== ''), sections };
}

/** What is wrong with the section `heading` of `sections`, which must be there once and with text. */
function problemOf(heading: string, sections: readonly Section[]): string | undefined {
  const found = sections.filter((section) => section.heading === heading);
  if (found.length === 0) {
    return `the section "${heading}" is missing`;
  }
  if (found.length > 1) {
    return `the section "${heading}" is there ${found.length} times`;
  }
  return found.some(({ body }) => body === '') ? `the section "${heading}" is empty` : undefined;
}

/** Every problem of the text of a file of guidance. A text without one has each section once, with text, and nothing else. */
export function guidanceProblems(text: string): readonly string[] {
  const { isPreceded, sections } = split(text);
  const headings = Object.values(HEADINGS);
  const strangers = sections
    .filter(({ heading }) => !headings.includes(heading))
    .map(({ heading }) => `the section "${heading}" is not a section of guidance`);
  const problems = headings.map((heading) => problemOf(heading, sections)).filter((problem) => problem !== undefined);
  return [...(isPreceded ? ['there is text before the first section'] : []), ...strangers, ...problems];
}

/** The guidance in the text of a file, or nothing when the text has a problem. `rename` gives a text of the source in the names of a config. */
export function parseGuidance(text: string, rename: (text: string) => string): Guidance | undefined {
  if (guidanceProblems(text).length > 0) {
    return undefined;
  }
  const { sections } = split(text);
  const named = Object.entries(HEADINGS).flatMap(([name, heading]) =>
    sections.filter((section) => section.heading === heading).map(({ body }) => [name, rename(body)]),
  );
  return guidanceSchema.parse(Object.fromEntries(named));
}
