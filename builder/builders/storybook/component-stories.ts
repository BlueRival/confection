// The pages of the components in the browser of the library: one file of stories for each item, made from the description of the library alone. The files
// are plain data in the format of Storybook, which reads the names in them without running them. Decided here, without a file.
import type { Component, Guidance, Item, LibraryDescription, Property } from '../../boundaries/library-description.ts';
import type { Example, Sample } from '../../../spec-support/sample.ts';
import { formatHtml } from '../../storybook/format-html.ts';
import { isKept } from '../../storybook/html-parts.ts';
import { controlOf } from './controls.ts';
import type { Known } from './controls.ts';
import { addressOf, titleOf, titleOfExample, titleWithTags } from './item-links.ts';
import type { Linker, Manner } from './item-links.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';

/** The control that holds the HTML of a sample, and the one that holds the data of the components in that HTML. No setting has these names. */
export const HTML = 'innerHTML';
export const INNER = 'innerSettings';

// A description as Markdown. Outside of code, a square bracket is only a bracket: Storybook takes `[key]: number` in the shape of some data for a link.
const asMarkdown = (text: string): string =>
  text
    .split(/(`[^`]*`)/)
    .map((part) => (part.startsWith('`') ? part : part.replaceAll('[', String.raw`\[`)))
    .join('');

const GUIDANCE: readonly (readonly [keyof Guidance, string, Manner])[] = [
  ['whenToUse', 'When to use', 'use'],
  ['whenNotToUse', 'When not to use', 'use'],
  ['contentRules', 'Content rules', 'rules'],
  ['accessibility', 'Accessibility', 'rules'],
  ['relatedItems', 'Related items', 'use'],
];

// The events that nearly every component has.
const COMMON_EVENT = /-(?:click|key-down|key-up|focus|blur)$/;

/** What a page takes from the rest of the library: the names of the icons, every component, and the links to the other pages. */
export interface Surroundings {
  readonly components: readonly Component[];
  readonly icons: LibraryDescription['icons'];
  readonly link: Linker;
}

// Turns a description on the page of an item into Markdown with its links.
type Describe = (text: string) => string;

// What the page says above the first sample: what the item is, and its tags or its classes.
function introduction({ description, components, classes }: Item, describe: Describe): string {
  const names = components.length > 0 ? components.map(({ tag }) => `\`<${tag}>\``) : classes.blocks.map((name) => `\`.${name}\``);
  return [describe(description), ...(names.length > 0 ? [names.join(' ')] : [])].join('\n\n');
}

// What it says under the first sample and its controls: the guidance of the authors.
// How a page listens to the events of one component, and what it hears from inside it.
function listeningTo({ tag, events, slots, stopsEvents }: Component): string {
  const own = events.find(({ name }) => !COMMON_EVENT.test(name)) ?? events[0];
  if (own === undefined) {
    return '';
  }
  const inside = [
    ...(stopsEvents ? ['The events of the components inside it end at it. A listener on an element around it does not hear them.'] : []),
    ...(slots.length > 0
      ? ['A listener on it also hears the events of the components that you put inside it. `event.target` is the one that sent the event.']
      : []),
  ];
  const code = `document.querySelector('${tag}').addEventListener('${own.name}', (event) => console.log(event.detail));`;
  return [`Listen on the \`<${tag}>\` itself:`, `\`\`\`js\n${code}\n\`\`\``, ...inside].join('\n\n');
}

function eventsText({ components }: Item): readonly string[] {
  const texts = components.map(listeningTo).filter((text) => text !== '');
  const more =
    'The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.';
  return texts.length === 0 ? [] : [['## Events', ...texts, more].join('\n\n')];
}

const guidanceText = (item: Item, link: Linker): string => {
  const { guidance } = item;
  const sections = guidance === undefined ? [] : GUIDANCE.map(([key, heading, manner]) => `## ${heading}\n\n${link(guidance[key], item, manner)}`);
  return [...sections.slice(0, -1), ...eventsText(item), ...sections.slice(-1)].join('\n\n');
};

// The type of a setting, with the declarations of the types it names.
function typeOf(type: string, types: Component['types']) {
  const named = types.filter(({ name }) => new RegExp(`\\b${name}\\b`).test(type)).map(({ declaration }) => declaration);
  return { summary: type, ...(named.length > 0 && { detail: named.join('\n\n') }) };
}

const settingRow = (property: Property, category: string, known: Known) => ({
  ...controlOf(property, known),
  name: property.name,
  description: property.description,
  table: {
    category,
    type: typeOf(property.type, known.types),
    ...(property.default !== undefined && { defaultValue: { summary: JSON.stringify(property.default) } }),
  },
});

const note = (name: string, description: string, category: string, type?: string) => ({
  name,
  description,
  control: false as const,
  table: { category, ...(type !== undefined && { type: { summary: type } }) },
});

// The rows of one component. The settings of the first one are changed with its controls. Those of the others are set in the HTML, so they are only told.
function rowsOf(component: Component, first: boolean, { icons, describe }: { readonly icons: readonly string[]; readonly describe: Describe }) {
  const { tag, properties, slots, events, methods, types } = component;
  const of = (what: string): string => (first ? what : `${what} of ${tag}`);
  const settings = properties.map((property) => {
    const row = settingRow(property, of('Settings'), { icons, types });
    return first ? ([property.name, row] as const) : ([`${tag} ${property.name}`, { ...row, control: false }] as const);
  });
  const rows = [
    ...settings,
    ...slots.map(({ name, description }) => [`${tag} slot ${name}`, note(name === '' ? 'default' : name, description, of('Slots'))] as const),
    ...events.map(({ name, detail, description }) => [`${tag} event ${name}`, note(name, description, of('Events'), detail)] as const),
    ...methods.map(({ name, signature, description }) => [`${tag} method ${name}`, note(name, description, of('Methods'), signature)] as const),
  ];
  return rows.map(([name, row]) => [name, { ...row, description: describe(row.description) }] as const);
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

// The HTML in a sample, with the line breaks that a person sees in its control. A component whose spaces count keeps them.
const contentOf = ({ tag = '', html }: Sample): string => (isKept(tag) ? html : formatHtml(html));

// One sample as a story. Its controls start at the settings of the sample, and at the default for every other setting. The page has controls for the
// settings of one component at most, which is `controlled`.
function storyOf(sample: Sample, components: readonly Component[], controlled?: Component) {
  const component = components.find(({ tag }) => tag === sample.tag);
  const first = component !== undefined && component === controlled;
  return {
    name: sample.name,
    args: {
      ...(component && defaultsOf(component)),
      ...sample.settings,
      [HTML]: contentOf(sample),
      ...(sample.inner && { [INNER]: sample.inner }),
    },
    parameters: {
      ...((sample.tag ?? sample.actions) && {
        confection: { ...(sample.tag && { tag: sample.tag }), ...(sample.actions && { actions: sample.actions }) },
      }),
      ...(!first && { controls: { include: ['HTML', 'Data in the HTML'] } }),
    },
  };
}

// What the preview needs of the components whose tags stand for whole samples: how to write their settings, and the events to show.
const partsOf = (components: readonly Component[]) => ({
  components: Object.fromEntries(
    components.map((component) => [component.tag, { attributes: attributesOf(component), defaults: defaultsOf(component) }]),
  ),
  events: components.flatMap(({ events }) => events.map(({ name }) => name)),
});

/** The categories whose samples fill a window or lie over the page. On a page of its own each of them gets a frame, so that none covers the text. */
const FRAMED: Readonly<Record<string, string>> = { overlays: '480px', page: '640px', screen: '640px', slides: '560px', feedback: '320px' };

function metaOf(item: Item, { icons, link }: Surroundings) {
  const describe: Describe = (text) => link(asMarkdown(text), item, 'code');
  const height = FRAMED[item.category];
  return {
    // The address of the page stays that of the title alone.
    id: addressOf(titleOf(item)),
    title: titleWithTags(item),
    tags: ['autodocs'],
    argTypes: {
      ...CONTENT,
      ...Object.fromEntries(item.components.flatMap((component, index) => rowsOf(component, index === 0, { icons, describe }))),
    },
    parameters: {
      ...(height !== undefined && { layout: 'fullscreen' }),
      docs: { description: { component: introduction(item, describe) }, ...(height !== undefined && { story: { inline: false, height } }) },
      confection: {
        title: item.title,
        guidance: guidanceText(item, link),
        ...partsOf(item.components),
      },
    },
  };
}

// A file of stories: what holds for its page, and one story for each sample. `up` leads from its folder to that of the browser.
const fileOf = (up: string, meta: object, stories: readonly object[]): string =>
  [
    `import { showSample } from '${up}/show-sample.js';`,
    '',
    `export default {\n  "render": showSample,${literal(meta).slice(1)};`,
    '',
    ...stories.map((story, index) => `export const Sample${index + 1} = ${literal(story)};\n`),
  ].join('\n');

/** The file of stories of an item. */
export const componentStories = (item: Item, surroundings: Surroundings): StoryFile => ({
  path: `components/${item.category}/${item.id}.stories.js`,
  text: fileOf(
    '../../..',
    metaOf(item, surroundings),
    item.samples.map((sample) => storyOf(sample, item.components, item.components[0])),
  ),
});

// The components whose tags stand for whole samples of an example.
const usedIn = ({ samples }: Example, components: readonly Component[]): readonly Component[] =>
  components.filter((component) => samples.some(({ tag }) => tag === component.tag));

/** The file of stories of an example. Its page has the text of the example, and its HTML to copy and to change. */
export const exampleStories = (example: Example, { components, link }: Surroundings): StoryFile => ({
  // A folder for each group keeps the examples of a group together in the menu.
  path: `examples/${addressOf(example.group)}/${addressOf(example.title)}.stories.js`,
  text: fileOf(
    '../../..',
    {
      title: titleOfExample(example),
      tags: ['autodocs'],
      argTypes: CONTENT,
      parameters: {
        docs: { description: { component: link(asMarkdown(example.description), { id: '' }, 'use') } },
        confection: { guidance: '', ...partsOf(usedIn(example, components)) },
      },
    },
    example.samples.map((sample) => storyOf(sample, components)),
  ),
});
