// The pages of the components in the browser of the library: one file of stories for each item, made from the description of the library alone. The files
// are plain data in the format of Storybook, which reads the names in them without running them. Decided here, without a file.
import type { Component, Guidance, Item, LibraryDescription, Property } from '../../boundaries/library-description.ts';
import type { Sample } from '../../../spec-support/sample.ts';
import { controlOf } from './controls.ts';
import type { Known } from './controls.ts';

/** A file of the browser: its path in the folder of the stories, and its text. */
export interface StoryFile {
  readonly path: string;
  readonly text: string;
}

/** The control that holds the HTML of a sample, and the one that holds the data of the components in that HTML. No setting has these names. */
export const HTML = 'innerHTML';
export const INNER = 'innerSettings';

/** The name of a category as the menu shows it: `data-display` is `Data display`. */
export const labelOf = (category: string): string => (category.charAt(0).toUpperCase() + category.slice(1)).replaceAll('-', ' ');

// A description as Markdown. Outside of code, a square bracket is only a bracket: Storybook takes `[key]: number` in the shape of some data for a link.
const asMarkdown = (text: string): string =>
  text
    .split(/(`[^`]*`)/)
    .map((part) => (part.startsWith('`') ? part : part.replaceAll('[', String.raw`\[`)))
    .join('');

const GUIDANCE: readonly (readonly [keyof Guidance, string])[] = [
  ['whenToUse', 'When to use'],
  ['whenNotToUse', 'When not to use'],
  ['contentRules', 'Content rules'],
  ['accessibility', 'Accessibility'],
  ['relatedItems', 'Related items'],
];

// What the page says above the first sample: what the item is, and its tags or its classes.
function introduction({ description, components, classes }: Item): string {
  const names = components.length > 0 ? components.map(({ tag }) => `\`<${tag}>\``) : classes.blocks.map((name) => `\`.${name}\``);
  return [asMarkdown(description), ...(names.length > 0 ? [names.join(' ')] : [])].join('\n\n');
}

// What it says under the first sample and its controls: the guidance of the authors.
const guidanceText = ({ guidance }: Item): string =>
  guidance === undefined ? '' : GUIDANCE.map(([key, heading]) => `## ${heading}\n\n${guidance[key]}`).join('\n\n');

// The type of a setting, with the declarations of the types it names.
function typeOf(type: string, types: Component['types']) {
  const named = types.filter(({ name }) => new RegExp(`\\b${name}\\b`).test(type)).map(({ declaration }) => declaration);
  return { summary: type, ...(named.length > 0 && { detail: named.join('\n\n') }) };
}

const settingRow = (property: Property, category: string, known: Known) => ({
  ...controlOf(property, known),
  name: property.name,
  description: asMarkdown(property.description),
  table: {
    category,
    type: typeOf(property.type, known.types),
    ...(property.default !== undefined && { defaultValue: { summary: JSON.stringify(property.default) } }),
  },
});

const note = (name: string, description: string, category: string, type?: string) => ({
  name,
  description: asMarkdown(description),
  control: false as const,
  table: { category, ...(type !== undefined && { type: { summary: type } }) },
});

// The rows of one component. The settings of the first one are changed with its controls. Those of the others are set in the HTML, so they are only told.
function rowsOf(component: Component, first: boolean, icons: readonly string[]) {
  const { tag, properties, slots, events, methods, types } = component;
  const of = (what: string): string => (first ? what : `${what} of ${tag}`);
  const settings = properties.map((property) => {
    const row = settingRow(property, of('Settings'), { icons, types });
    return first ? ([property.name, row] as const) : ([`${tag} ${property.name}`, { ...row, control: false }] as const);
  });
  return [
    ...settings,
    ...slots.map(({ name, description }) => [`${tag} slot ${name}`, note(name === '' ? 'default' : name, description, of('Slots'))] as const),
    ...events.map(({ name, detail, description }) => [`${tag} event ${name}`, note(name, description, of('Events'), detail)] as const),
    ...methods.map(({ name, signature, description }) => [`${tag} method ${name}`, note(name, description, of('Methods'), signature)] as const),
  ];
}

const CONTENT = {
  [HTML]: {
    name: 'HTML',
    control: 'text',
    description: 'The HTML inside the element, or the whole sample when it has no element.',
    table: { category: 'Content' },
  },
  [INNER]: {
    name: 'Data in the HTML',
    control: 'object',
    description: 'The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.',
    table: { category: 'Content' },
    if: { arg: INNER, exists: true },
  },
};

// What the preview needs to know of a component to set it and to write its code.
const attributesOf = ({ properties }: Component) =>
  Object.fromEntries(properties.flatMap(({ name, attribute }) => (attribute === undefined ? [] : [[name, attribute]])));
const defaultsOf = ({ properties }: Component) =>
  Object.fromEntries(properties.flatMap((property) => (property.default === undefined ? [] : [[property.name, property.default]])));

// One sample as a story. Its controls start at the settings of the sample, and at the default for every other setting.
function storyOf(sample: Sample, item: Item) {
  const component = item.components.find(({ tag }) => tag === sample.tag);
  const first = component !== undefined && component === item.components[0];
  return {
    name: sample.name,
    args: {
      ...(component && defaultsOf(component)),
      ...sample.settings,
      [HTML]: sample.html,
      ...(sample.inner && { [INNER]: sample.inner }),
    },
    parameters: {
      ...(component && { confection: { tag: component.tag } }),
      ...(!first && { controls: { include: ['HTML', 'Data in the HTML'] } }),
    },
  };
}

/** The categories whose samples fill a window or lie over the page. On a page of its own each of them gets a frame, so that none covers the text. */
const FRAMED: Readonly<Record<string, string>> = { overlays: '480px', page: '640px', screen: '640px', slides: '560px', feedback: '320px' };

function metaOf(item: Item, icons: readonly string[]) {
  const height = FRAMED[item.category];
  return {
    title: `Components/${labelOf(item.category)}/${item.title}`,
    tags: ['autodocs'],
    argTypes: { ...CONTENT, ...Object.fromEntries(item.components.flatMap((component, index) => rowsOf(component, index === 0, icons))) },
    parameters: {
      ...(height !== undefined && { layout: 'fullscreen' }),
      docs: { description: { component: introduction(item) }, ...(height !== undefined && { story: { inline: false, height } }) },
      confection: {
        guidance: guidanceText(item),
        components: Object.fromEntries(
          item.components.map((component) => [component.tag, { attributes: attributesOf(component), defaults: defaultsOf(component) }]),
        ),
        events: item.components.flatMap(({ events }) => events.map(({ name }) => name)),
      },
    },
  };
}

/** Data as the text of a module. */
export const literal = (data: object): string => JSON.stringify(data, null, 2);

/** The file of stories of an item. */
export const componentStories = (item: Item, icons: LibraryDescription['icons']): StoryFile => ({
  path: `components/${item.category}/${item.id}.stories.js`,
  text: [
    "import { showSample } from '../../../show-sample.js';",
    '',
    `export default {\n  "render": showSample,${literal(metaOf(item, icons)).slice(1)};`,
    '',
    ...item.samples.map((sample, index) => `export const Sample${index + 1} = ${literal(storyOf(sample, item))};\n`),
  ].join('\n'),
});
