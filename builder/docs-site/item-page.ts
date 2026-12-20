// The page of one item of the library: what it is, its samples with the code that makes each one, how to use it, and everything it takes and gives.
import type { Component, Item, Property } from '../boundaries/library-description.ts';
import type { Sample } from '../../spec-support/sample.ts';
import { exampleCode, FRAMEWORKS } from './example-code.ts';
import type { CodeFile, ExampleCode, Framework } from './example-code.ts';
import type { Page } from './frame.ts';
import type { Components } from './sample-code.ts';
import { codeBlock, escaped, heading, inlineCode, inlineHtml, textHtml } from './text.ts';
import type { AddressOf } from './text.ts';

/** The items whose samples are windows over the whole page. On their page a button opens each one. */
const WINDOWS: ReadonlySet<string> = new Set(['command-palette', 'confirmation-dialog', 'drawer', 'modal-dialog']);
const ICON_NAME = 'IconName';

/** What the page needs to know of the rest of the library. */
export interface Library {
  readonly components: Components;
  readonly addressOf: AddressOf;
  /** The value of a token in the light and in the dark theme, by its name. */
  readonly tokens: ReadonlyMap<string, TokenValue>;
}
export interface TokenValue {
  readonly property: string;
  readonly light: string;
  readonly dark: string;
}

/** What the script of the site sets on the components of a sample, because no attribute can hold it. */
export interface SampleData {
  readonly settings: NonNullable<Sample['settings']>;
  readonly inner: NonNullable<Sample['inner']>;
}

type Row = readonly string[];
/** A table. The cells are HTML, and the first one names the row. */
export const table = (
  label: string,
  heads: readonly string[],
  rows: readonly Row[],
): string => `<div class="docs-table" role="region" aria-label="${escaped(label)}" tabindex="0"><table>
<thead><tr>${heads.map((head) => `<th scope="col">${head}</th>`).join('')}</tr></thead>
<tbody>
${rows.map(([first = '', ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n')}
</tbody>
</table></div>`;

const section = (title: string, content: string): string => (content === '' ? '' : `<section>\n${heading(2, title)}\n${content}\n</section>`);

const syntaxName = (file: CodeFile): string => ({ html: 'html', javascript: 'js', typescript: 'ts' })[file.syntax];
const codePanel = (framework: Framework, code: ExampleCode): string =>
  `<cf-tabs-panel label="${framework}">${code[framework].map((file) => codeBlock(file.code, syntaxName(file), file.name)).join('\n')}</cf-tabs-panel>`;

function sampleHtml(item: Item, sample: Sample, components: Components): string {
  const code = exampleCode(sample, components);
  const drawn = sample.tag === undefined ? sample.html : `<${sample.tag}>${sample.html}</${sample.tag}>`;
  const opener = WINDOWS.has(item.id) ? '<cf-button class="docs-open" variant="secondary">Open the sample</cf-button>\n' : '';
  return `<article class="docs-sample">
${heading(3, sample.name)}
${opener}<div class="docs-room">${drawn}</div>
<cf-tabs class="docs-code" label="Code of the sample: ${escaped(sample.name)}">
${FRAMEWORKS.map((framework) => codePanel(framework, code)).join('\n')}
</cf-tabs>
</article>`;
}

const sampleData = (item: Item): readonly SampleData[] =>
  item.samples.map(({ settings = {}, inner = {} }) => ({ settings: WINDOWS.has(item.id) ? { ...settings, open: false } : settings, inner }));
// Between the tags of a script, only `<` could end it.
const dataScript = (data: readonly SampleData[]): string =>
  `<script type="application/json" id="sample-data">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

const typeHtml = (type: string): string => (type === ICON_NAME ? `<a href="icons.html">${inlineCode(ICON_NAME)}</a>` : inlineCode(type));
const defaultHtml = ({ default: value }: Property): string => (value === undefined ? '' : inlineCode(JSON.stringify(value)));
const nameHtml = ({ name, attribute }: Property): string =>
  inlineCode(name) + (attribute === undefined || attribute === name ? '' : `<br>${inlineCode(attribute)} in HTML`);

/** What a component takes and gives, under its tag when the item has more than one. */
function componentHtml(component: Component, addressOf: AddressOf): string {
  const text = (one: string): string => inlineHtml(one, addressOf);
  const part = (title: string, heads: readonly string[], rows: readonly Row[]): string =>
    rows.length === 0 ? '' : `${heading(3, title, `${component.tag}-${title.toLowerCase()}`)}\n${table(`${title} of ${component.tag}`, heads, rows)}`;
  const slotName = (name: string): string => (name === '' ? 'The content between the tags' : inlineCode(name));
  const detail = (one: string): string => (one === 'void' ? 'Nothing' : inlineCode(one));
  const types = component.types
    .filter((one) => one.name !== ICON_NAME)
    .map((one) => (one.declaration.startsWith('export') ? one.declaration : `export type ${one.name} = ${one.declaration};`));
  return [
    part(
      'Settings',
      ['Name', 'Type', 'Default', 'What it does'],
      component.properties.map((one) => [nameHtml(one), typeHtml(one.type), defaultHtml(one), text(one.description)]),
    ),
    part(
      'Slots',
      ['Name', 'What goes in it'],
      component.slots.map((one) => [slotName(one.name), text(one.description)]),
    ),
    part(
      'Events',
      ['Name', 'Detail', 'When'],
      component.events.map((one) => [inlineCode(one.name), detail(one.detail), text(one.description)]),
    ),
    part(
      'Methods',
      ['Name', 'What it does'],
      component.methods.map((one) => [inlineCode(one.signature), text(one.description)]),
    ),
    part(
      'Parts',
      ['Name', 'What it is'],
      component.parts.map((one) => [inlineCode(one.name), text(one.description)]),
    ),
    types.length === 0 ? '' : `${heading(3, 'Types', `${component.tag}-types`)}\n${codeBlock(types.join('\n\n'), 'ts')}`,
  ]
    .filter((one) => one !== '')
    .join('\n');
}

const classesHtml = ({ classes, components }: Item): string => {
  const names = components.length > 0 ? [] : [...classes.blocks, ...classes.elements, ...classes.variants];
  return names.length === 0 ? '' : `<ul class="docs-names">${names.map((name) => `<li>${inlineCode(name)}</li>`).join('')}</ul>`;
};

const tokensHtml = (item: Item, tokens: Library['tokens']): string => {
  const rows = item.tokens.map(({ name, properties }) => {
    const value = tokens.get(name);
    return [inlineCode(value?.property ?? name), properties.map(inlineCode).join(', '), value === undefined ? '' : inlineCode(value.light)];
  });
  return rows.length === 0 ? '' : table('Tokens', ['Token', 'Sets', 'Value in the light theme'], rows);
};

const guidanceHtml = ({ guidance }: Item, addressOf: AddressOf): string => {
  if (guidance === undefined) {
    return '';
  }
  const { whenToUse, whenNotToUse, contentRules, accessibility, relatedItems } = guidance;
  const parts = [
    ['When to use it', whenToUse],
    ['When not to use it', whenNotToUse],
    ['Writing the text', contentRules],
    ['Accessibility', accessibility],
    ['Related', relatedItems],
  ] as const;
  return parts.map(([title, text]) => section(title, textHtml(text, addressOf))).join('\n');
};

/** The name of a category, as a person reads it: `data-display` is Data display. */
export const categoryName = (category: string): string => category.charAt(0).toUpperCase() + category.slice(1).replaceAll('-', ' ');

/** The page of an item. */
export function itemPage(item: Item, library: Library): Page {
  // A name in backticks that is the item itself stays a name.
  const addressOf: AddressOf = (name) => (name === item.id ? null : library.addressOf(name));
  const several = item.components.length > 1;
  const tags = item.components.map((component) => inlineCode(`<${component.tag}>`)).join(' ');
  const reference = item.components.map((component) =>
    section(
      several ? `Reference: ${component.tag}` : 'Reference',
      `${several ? `<p>${inlineHtml(component.description, addressOf)}</p>\n` : ''}${componentHtml(component, addressOf)}`,
    ),
  );
  const content = [
    `<header class="docs-head">
<p class="cf-eyebrow-label"><a href="components.html#${item.category}">${categoryName(item.category)}</a></p>
${heading(1, item.title)}
<div class="docs-lead">${textHtml(item.description, addressOf)}</div>
${tags === '' ? '' : `<p>${tags}</p>`}
</header>`,
    section('Samples', item.samples.map((sample) => sampleHtml(item, sample, library.components)).join('\n')),
    guidanceHtml(item, addressOf),
    ...reference,
    section('Classes', classesHtml(item)),
    section('Tokens', tokensHtml(item, library.tokens)),
    dataScript(sampleData(item)),
  ];
  return {
    file: `${item.id}.html`,
    title: item.title,
    description: item.description.replaceAll('`', ''),
    content: content.filter((one) => one !== '').join('\n'),
  };
}
