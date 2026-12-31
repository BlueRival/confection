// A sample of an element: the element as a page would use it, with settings and content that are made up and always the same. Each element has a
// file of samples beside its source, with three of them, each a different use of the element. The samples are data only, so any page can show them.
import { z } from 'zod';

/** How the name of a file of samples ends. */
export const SAMPLES_END = '.samples.ts';
/** How many samples each element has. */
export const SAMPLES_OF_AN_ELEMENT = 3;

/** What a part of a sample does to another part: a click or a sent form shows or closes something, such as the button that opens a dialog. */
const actionSchema = z
  .object({ from: z.string().min(1), on: z.enum(['click', 'submit']), does: z.enum(['show', 'close']), to: z.string().min(1) })
  .strict()
  .readonly();
export type SampleAction = z.infer<typeof actionSchema>;

const valueSchema = z.json();
/** A value of a setting: anything that is data. */
export type SampleValue = z.infer<typeof valueSchema>;

/**
 * One sample. With a tag it is one component: the settings are set on it and the HTML is its content. With no tag the HTML is the whole sample,
 * which is how an element that is only classes of the stylesheet is shown.
 */
export const sampleSchema = z
  .object({
    name: z.string().min(1),
    tag: z
      .string()
      .regex(/^[a-z]+(-[a-z0-9]+)+$/)
      .optional(),
    settings: z.record(z.string(), valueSchema).optional(),
    html: z.string(),
    /** The settings of components inside the HTML that are lists or objects, which an attribute cannot hold: by the value of the attribute data-inner of the component. */
    inner: z.record(z.string(), z.record(z.string(), valueSchema)).optional(),
    /** What the parts of the HTML do to each other, by the ids of the parts. */
    actions: z.array(actionSchema).readonly().optional(),
  })
  .strict()
  .readonly();
export type Sample = z.infer<typeof sampleSchema>;

/** What a spec may give a setting of a component: data, and also what data cannot hold, a missing value, a function, a date or a DOM node. */
export type SettingValue =
  | SampleValue
  | undefined
  | Date
  | Node
  | ((...given: never[]) => SettingValue | Promise<SettingValue>)
  | readonly SettingValue[]
  | { readonly [key: string]: SettingValue };

const ID = /\sid="([^"]+)"/g;
const idsIn = (samples: readonly Sample[]): string[] => samples.flatMap(({ html }) => [...html.matchAll(ID)].map(([, id = '']) => id));

function checkIds(samples: readonly Sample[], context: z.RefinementCtx): void {
  const ids = idsIn(samples);
  const repeated = new Set(ids.filter((id, index) => ids.indexOf(id) !== index));
  for (const id of repeated) {
    context.addIssue({ code: 'custom', message: `more than one element of the samples has the id "${id}"` });
  }
  const named = samples.flatMap(({ actions = [] }) => actions.flatMap(({ from, to }) => [from, to]));
  for (const id of new Set(named.filter((one) => !ids.includes(one)))) {
    context.addIssue({ code: 'custom', message: `an action names the id "${id}", which no element of the samples has` });
  }
}

/** The samples of any item of a built library. A page shows them together, so no two elements in them have the same id. */
export const itemSamplesSchema = z.array(sampleSchema).min(1).superRefine(checkIds).readonly();

/** The samples of one element of the library, as its file gives them. */
export const samplesSchema = z.array(sampleSchema).length(SAMPLES_OF_AN_ELEMENT).superRefine(checkIds).readonly();

/** How the name of a file with an example ends. */
export const EXAMPLE_END = '.example.ts';

/** The groups of the examples, in the order of the menu, which is that of the alphabet. Every example is in one of them. */
export const EXAMPLE_GROUPS = [
  'Pages',
  'Forms',
  'Address Forms',
  'Navigation',
  'Actions',
  'Cards',
  'Charts',
  'Diagrams',
  'Documents',
  'Slides',
  'Emails',
] as const;

/** An example: a complete layout made of parts of the library, to copy. It is no part of the library itself, so it has no tag, no class and no styles. */
export const exampleSchema = z
  .object({
    title: z.string().min(1),
    group: z.enum(EXAMPLE_GROUPS),
    description: z.string().min(1),
    samples: z.array(sampleSchema).min(1).superRefine(checkIds).readonly(),
  })
  .strict()
  .readonly();
export type Example = z.infer<typeof exampleSchema>;
