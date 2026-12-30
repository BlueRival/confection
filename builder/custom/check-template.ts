// What is wrong with a template of a custom component before anything is compiled: a tag, a class, a value, a slot or a handler that does not exist.
import type { Definition } from './definition.ts';
import { directivesOf, placed } from './template-names.ts';
import type { Placed } from './template-names.ts';
import { partsOf } from './template.ts';
import type { Attribute, LineProblem, Template } from './template.ts';

/** What there is to use. */
export interface Known {
  readonly prefix: string;
  /** The tags of the library and of every custom component. */
  readonly tags: ReadonlySet<string>;
  /** The classes of the library. */
  readonly classes: ReadonlySet<string>;
  /** The names that the handlers of the component export. */
  readonly handlers: readonly string[];
}

const REFUSED: Readonly<Record<string, string>> = {
  script: 'a template holds no script: write it in handlers.js',
  style: 'a template holds no styles: write them in styles.css',
};

/** The classes in the attributes of an element, but for those that a value makes. */
export const classesIn = (attributes: readonly Attribute[]): string[] =>
  attributes.filter(({ name }) => name === 'class').flatMap(({ value }) => value.split(/\s+/).filter((one) => one !== '' && !one.includes('{')));

/** What is wrong with the tag and the classes of an element. */
function elementProblems(tag: string, attributes: readonly Attribute[], { prefix, tags, classes }: Known): string[] {
  const own = `${prefix}-`;
  return [
    ...(REFUSED[tag] === undefined ? [] : [REFUSED[tag]]),
    ...(tag.startsWith(own) && !tags.has(tag) ? [`there is no component <${tag}>`] : []),
    ...(attributes.some(({ name }) => name === 'style') ? ['write the styles in styles.css, not in a style attribute'] : []),
    ...classesIn(attributes)
      .filter((one) => one.startsWith(own) && !classes.has(one))
      .map((one) => `the library has no class "${one}"`),
  ];
}

const slotOf = (attributes: readonly Attribute[]): string => attributes.find(({ name }) => name === 'name')?.value ?? '';

// A slot that repeats has a value in its name, so its names are known on the page alone.
const isFixed = (slot: string): boolean => !slot.includes('{');

const slotProblem = (tag: string, attributes: readonly Attribute[], { slots }: Definition): string[] => {
  const slot = slotOf(attributes);
  return tag === 'slot' && isFixed(slot) && !Object.hasOwn(slots, slot) ? [`the slot "${slot}" is not in the "slots" of component.json`] : [];
};

const unknownValue = (path: readonly string[], names: readonly string[], { settings, state }: Definition): string[] => {
  const [name = ''] = path;
  return names.includes(name) || Object.hasOwn(settings, name) || Object.hasOwn(state, name)
    ? []
    : [`"${name}" is neither a setting nor a state of component.json`];
};

const textProblems = (text: string, names: readonly string[], definition: Definition): string[] => {
  const { parts, wrong } = partsOf(text);
  return [
    ...wrong.map((one) => `${one} is not the name of a value, such as {heading} or {topic.label}`),
    ...parts.flatMap((part) => ('path' in part ? unknownValue(part.path, names, definition) : [])),
  ];
};

function directiveProblems({ directives, names }: Placed, definition: Definition, { handlers }: Known): string[] {
  if (directives === undefined) {
    return [];
  }
  const { each, condition, listeners, attributes } = directives;
  const outside = each === undefined ? names : names.slice(0, -1);
  return [
    ...(each === undefined ? [] : unknownValue(each.list, outside, definition)),
    ...(condition === undefined ? [] : unknownValue(condition.path, names, definition)),
    ...listeners
      .filter(({ does }) => !handlers.includes(does) && !Object.hasOwn(definition.events, does))
      .map(({ event, does }) => `on-${event}="${does}": handlers.js exports no "${does}", and component.json has no event of this name`),
    ...attributes.flatMap(({ value }) => textProblems(value, names, definition)),
  ];
}

function problemsAt(one: Placed, definition: Definition, known: Known): string[] {
  const { piece, names } = one;
  if (piece.kind === 'text') {
    return textProblems(piece.text, names, definition);
  }
  if (piece.kind === 'close') {
    return [];
  }
  return [
    ...elementProblems(piece.tag, piece.attributes, known),
    ...slotProblem(piece.tag, piece.attributes, definition),
    ...directivesOf(piece.attributes).wrong,
    ...directiveProblems(one, definition, known),
  ];
}

/** Every problem of a template. */
export function templateProblems({ pieces, problems }: Template, definition: Definition, known: Known): readonly LineProblem[] {
  const drawn = pieces.flatMap((piece) => (piece.kind === 'open' && piece.tag === 'slot' ? [slotOf(piece.attributes)] : []));
  // A slot with a value in its name stands for the names that it can take.
  const missing = drawn.every(isFixed) ? Object.keys(definition.slots).filter((slot) => !drawn.includes(slot)) : [];
  return [
    ...problems,
    ...placed(pieces).flatMap((one) => problemsAt(one, definition, known).map((message) => ({ line: one.piece.line, message }))),
    ...missing.map((slot) => ({ line: 1, message: `the slot "${slot}" of component.json is nowhere in the template` })),
  ];
}

/** The problems of the HTML of a sample: what cannot be read, and the tags and classes that do not exist. */
export const sampleProblems = ({ pieces, problems }: Template, known: Known): readonly string[] => [
  ...problems.map(({ message }) => message),
  ...pieces.flatMap((piece) => (piece.kind === 'open' ? elementProblems(piece.tag, piece.attributes, known) : [])),
];
