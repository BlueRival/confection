// What `component.json` of a custom component holds: its settings, its state, its slots, its events and its samples. The one place that states its keys.
import { z } from 'zod';
import { sampleSchema } from '../../spec-support/sample.ts';
import { choice, flag, text } from '../config/kinds.ts';
import { problemsOf } from '../config/problems.ts';
import type { Problem } from '../config/problems.ts';
import { list, section, whenValid } from '../config/structure.ts';
import type { JsonValue } from '../pipeline/schemas.ts';

const NAME = /^[a-z][A-Za-z0-9]*$/;
/** The form of the name of a component, of a slot and of an event. */
export const KEBAB = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

// What every element of a page has already. A setting of the same name would hide it.
const TAKEN = new Set(
  `accessKey attributes autofocus children className click contentEditable dataset dir draggable focus blur hidden id inert innerHTML innerText lang
  localName nodeName nonce normalize offsetHeight offsetWidth part popover prefix remove role scroll slot spellcheck style tabIndex tagName textContent title
  translate key ref class`.split(/\s+/),
);

// A map whose keys are names that the person chooses.
const named = <Value extends z.ZodType>(value: Value, form: RegExp, hint: string) =>
  z.record(z.string(), value, { error: 'expected a map' }).superRefine((map, context) => {
    for (const name of Object.keys(map).filter((one) => !form.test(one))) {
      context.addIssue({ code: 'custom', path: [name], message: `"${name}" is not valid: use ${hint}` });
    }
  });

const values = <Value extends z.ZodType>(value: Value) =>
  named(value, NAME, 'letters and digits, with a lower case letter first, such as pageSize').superRefine((map, context) => {
    for (const name of Object.keys(map).filter((one) => TAKEN.has(one))) {
      context.addIssue({ code: 'custom', path: [name], message: `every element has "${name}" already, so take another name` });
    }
  });

/** The types of a setting, each with what a default of it is. */
const DEFAULTS: Readonly<Record<string, z.ZodType>> = {
  text: z.string(),
  number: z.number(),
  'true-false': z.boolean(),
  list: z.array(z.json()),
  data: z.json(),
};

const setting = section({
  type: choice(['text', 'number', 'true-false', 'list', 'data', 'choices']),
  choices: list(text(), { min: 2 }).optional(),
  default: z.json().optional(),
  description: text(),
}).superRefine(({ type, choices, default: given }, context) => {
  if ((type === 'choices') !== (choices !== undefined)) {
    context.addIssue({ code: 'custom', path: ['choices'], message: 'a list of words goes with the type "choices", and only with it' });
  }
  const allowed = choices === undefined ? DEFAULTS[type] : z.enum(choices);
  if (given !== undefined && allowed && !allowed.safeParse(given).success) {
    context.addIssue({ code: 'custom', path: ['default'], message: `is no value of the type "${type}"` });
  }
}, whenValid);
export type Setting = z.infer<typeof setting>;

const slotName = /^([a-z][a-z0-9]*(-[a-z0-9]+)*)?$/;

const definitionSchema = section(
  {
    description: text(),
    settings: values(setting).default({}),
    // What only the component itself knows, with the value that each has at the start.
    state: values(z.json()).default({}),
    slots: named(text(), slotName, 'lower case words with a hyphen between them, or "" for the content between the tags').default({}),
    events: named(text(), KEBAB, 'lower case words with a hyphen between them, such as page-change').default({}),
    stopsEvents: flag().default(false),
    samples: list(z.object({ name: text(), settings: z.record(z.string(), z.json()).optional(), html: z.string().default('') }).strict(), { min: 1 }),
  },
  { notAMap: 'a component must be a map of keys' },
).superRefine(({ settings, state, samples }, context) => {
  for (const name of Object.keys(state).filter((one) => Object.hasOwn(settings, one))) {
    context.addIssue({ code: 'custom', path: ['state', name], message: 'a setting has this name already' });
  }
  samples.forEach((sample, index) => {
    for (const name of Object.keys(sample.settings ?? {}).filter((one) => !Object.hasOwn(settings, one))) {
      context.addIssue({ code: 'custom', path: ['samples', index, 'settings', name], message: 'the component has no such setting' });
    }
  });
}, whenValid);
/** What a component is, after its defaults are filled in. */
export type Definition = z.infer<typeof definitionSchema>;

/** The definition in the value of the file, or what is wrong with it. */
export function parseDefinition(raw: JsonValue): { readonly definition?: Definition; readonly problems: readonly Problem[] } {
  const result = definitionSchema.safeParse(raw, { reportInput: true });
  return result.success ? { definition: result.data, problems: [] } : { problems: problemsOf(result.error.issues) };
}

/** The samples of a component as the library keeps them: with its tag. */
export const samplesOf = (tag: string, { samples }: Definition) => samples.map((sample) => sampleSchema.parse({ ...sample, tag }));
