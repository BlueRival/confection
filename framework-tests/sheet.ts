// The contact sheet: one page that holds everything the built library has, each once. Every token is applied to a line of text, every component is
// there with a word in each of its slots and a label where it takes one, and every class of the stylesheet of the elements is on an element of its own. The list is read from the
// built library in dist, so the sheet follows whatever was built. After them come the samples of the elements: each element as a page would use it.
import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { sheetSamplesSchema } from './samples.ts';
import type { SheetSample } from './samples.ts';

/** The list of components that the build writes, as far as the sheet reads it. */
const docsSchema = z.object({ components: z.array(z.object({ tag: z.string(), slots: z.array(z.object({ name: z.string() })), props: z.array(z.object({ name: z.string(), type: z.string() })) })).min(1) });

// The name of a slot as a page writes it. The docs name a slot of one row as "detail-<id>", and a page puts an id in its place.
const filledIn = (slot: string): string => slot.replace(/<\w+>/g, '1');

const componentSchema = z.object({ tag: z.string(), slots: z.array(z.string()).readonly(), labelled: z.boolean(), timed: z.boolean() }).readonly();
/** What the sheet shows: the custom properties of the tokens, the components with the names of their slots, and the classes of the stylesheet. */
export const sheetSchema = z.object({ prefix: z.string().min(1), tokens: z.array(z.string()).min(1).readonly(), components: z.array(componentSchema).min(1).readonly(), classes: z.array(z.string()).readonly(), samples: sheetSamplesSchema }).readonly();
export type Sheet = z.infer<typeof sheetSchema>;
export type SheetComponent = z.infer<typeof componentSchema>;

/** The setting that names a component to assistive technology. A component that has it gets a word for it on the sheet, as a page would give it. */
export const LABEL = 'label';
/**
 * The setting for how long a component stays. One that has it gets zero, which is no limit: a toast takes itself off the page after its time, and
 * would be missing from a sheet that a busy machine reads later than that.
 */
export const DURATION = 'duration';
/** The slot of a component that has no name. */
export const DEFAULT_SLOT = '';

const unique = (names: readonly string[]): string[] => [...new Set(names)].sort();

// The custom properties that a stylesheet sets on the root of the document, which is where the tokens are. A property that a rule sets on some
// other element belongs to that element and is no token.
function rootProperties(css: string, prefix: string): string[] {
  // A rule is on the root when one of its selectors is the root alone, with or without a condition on the root: no element below it.
  const onRoot = (selectors: string): boolean => selectors.split(',').some((selector) => /^:root\S*$/.test(selector.trim()));
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((rule) => onRoot(rule[1] ?? ''));
  const property = new RegExp(`(--${prefix}-[a-z0-9-]+)\\s*:`, 'g');
  return unique(rules.flatMap((rule) => [...(rule[2] ?? '').matchAll(property)].map((found) => found[1] ?? '')));
}

/** Reads the sheet of the built library in the folder `dist`, with the samples of the elements. */
export function readSheet(dist: string, samples: readonly SheetSample[]): Sheet {
  const read = (file: string): string => fs.readFileSync(path.join(dist, file), 'utf8');
  const docs = docsSchema.parse(JSON.parse(read('docs.json')));
  const prefix = (docs.components[0]?.tag ?? '').split('-')[0] ?? '';
  const tags = new Set(docs.components.map((component) => component.tag));
  const tokens = rootProperties(read(path.join('components', 'tokens.css')), prefix);
  // A class of the stylesheet that is the class of a whole element: not a part of one, not a variant of one, and not the tag of a component.
  const blocks = [...read(path.join('components', 'elements.css')).matchAll(new RegExp(`\\.(${prefix}-[a-z0-9]+(?:-[a-z0-9]+)*)(?![a-z0-9_-])`, 'g'))].map((found) => found[1] ?? '');
  return sheetSchema.parse({
    prefix,
    tokens,
    components: docs.components.map((component) => ({ tag: component.tag, slots: component.slots.map((slot) => filledIn(slot.name)), labelled: component.props.some((prop) => prop.name === LABEL), timed: component.props.some((prop) => prop.name === DURATION && prop.type === 'number') })),
    classes: unique(blocks).filter((name) => !tags.has(name)),
    samples,
  });
}

/** The name a wrapper gives the component of a tag: cf-data-table is CfDataTable. */
export const wrapperName = (tag: string): string => tag.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');
