// The files of the browser of a library: a page for every item with every setting, a page for every kind of token, and the first page.
import { describe, expect, it } from 'vitest';
import type { Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { pageStyles, storyFiles } from './browser-files.ts';

const samples = (html: string, tag?: string): Item['samples'] =>
  ['One', 'Two', 'Three'].map((name) => ({ name, html, ...(tag !== undefined && { tag, settings: { rows: [{ id: name }] } }) }));
const NO_CLASSES = { blocks: [], elements: [], variants: [] };
const none = { events: [], methods: [], slots: [], parts: [], types: [], uses: [] };

const TABLE: Item = {
  id: 'data-table',
  title: 'Data table',
  category: 'data-display',
  classes: NO_CLASSES,
  tokens: [],
  samples: samples('<p>Text</p>', 'x-table'),
  description: 'Rows of data, as [{ [key]: number }] or `[1]`.',
  guidance: { whenToUse: '- Many rows.', whenNotToUse: '- One row.', contentRules: '- Short.', accessibility: '- Keys.', relatedItems: '- `list`' },
  components: [
    {
      ...none,
      tag: 'x-table',
      description: 'Rows of data.',
      properties: [
        { name: 'rows', type: 'Row[]', description: 'The rows.' },
        { name: 'size', attribute: 'size', type: 'Size', values: ['sm', 'md'], default: 'md', description: 'The size.' },
      ],
      events: [{ name: 'x-sort', detail: '{ key: string }', bubbles: true, cancelable: false, composed: true, description: 'Sorted.' }],
      slots: [
        { name: '', description: 'The text.' },
        { name: 'footer', description: 'The end.' },
      ],
      methods: [{ name: 'show', signature: 'show() => Promise<void>', description: 'Shows it.' }],
      types: [{ name: 'Row', declaration: 'export interface Row { id: string }' }],
    },
    {
      ...none,
      tag: 'x-table-row',
      description: 'A row.',
      properties: [{ name: 'size', attribute: 'size', type: 'string', description: 'Its size.' }],
    },
  ],
};
const SKIP_LINK: Item = {
  id: 'skip-link',
  title: 'Skip link',
  category: 'overlays',
  classes: { ...NO_CLASSES, blocks: ['x-skip'] },
  tokens: [],
  samples: samples('<a class="x-skip">Skip</a>'),
  description: 'A link.',
  components: [],
};
const token = (name: string, style?: string): LibraryDescription['tokens'][number] => ({
  name,
  property: `--x-${name.replaceAll('.', '-')}`,
  type: 'dimension',
  description: `About ${name}.`,
  ...(style !== undefined && { style }),
  light: { value: '1px' },
  dark: { value: '2px' },
});
const LIBRARY: LibraryDescription = {
  prefix: 'x',
  baseClasses: NO_CLASSES,
  icons: ['add'],
  tokens: [token('color.text'), token('space.100'), token('type.body.font-family', 'type.body')],
  palette: [],
  codeColors: [],
  bandStops: { property: '--x-band', value: 'none' },
  items: [TABLE, SKIP_LINK],
  examples: [],
};

// The stories of a table whose samples have this HTML in an element with this tag.
const htmlOf = (tag: string): string | undefined =>
  storyFiles({ ...LIBRARY, items: [{ ...TABLE, samples: samples('<p>One</p><p>Two</p>', tag) }] }).at(-1)?.text;

const files = storyFiles(LIBRARY);
const textOf = (path: string): string => files.find((file) => file.path === path)?.text ?? '';
const table = textOf('components/data-display/data-table.stories.js');
const link = textOf('components/overlays/skip-link.stories.js');

describe('the page of a component', () => {
  it('is found by each of its tags: the name in the menu ends with them', () => {
    expect(table).toContain('"title": "Components/Data display/Data table: x-table x-table-row"');
  });

  it('is in the menu under its category, with a page of documentation', () => {
    expect(table).toContain('"id": "components-data-display-data-table"');
    expect(table).toContain('"autodocs"');
    expect(table).toContain('Rows of data, as \\\\[{ \\\\[key]: number }] or `[1]`.\\n\\n`<x-table>` `<x-table-row>`');
  });

  it('has the guidance of its authors, for the part under the sample', () => {
    expect(table).toContain('"guidance": "## When to use\\n\\n- Many rows.\\n\\n## When not to use');
    expect(link).toContain('"guidance": ""');
  });

  it('has each sample, with the settings of the sample over the defaults', () => {
    expect(table.match(/export const Sample\d/g)).toHaveLength(3);
    const story = JSON.parse(/Sample1 = (\{[\s\S]*?\n\});/.exec(table)?.[1] ?? '');
    expect(story).toEqual({
      name: 'One',
      args: { size: 'md', rows: [{ id: 'One' }], innerHTML: '<p>Text</p>' },
      parameters: { confection: { tag: 'x-table' } },
    });
  });

  it('tells every setting, slot, event and method, and the type of a setting', () => {
    for (const row of [
      '"x-table slot "',
      '"x-table slot footer"',
      '"x-table event x-sort"',
      '"x-table method show"',
      '"x-table-row size"',
      'export interface Row',
    ]) {
      expect(table).toContain(row);
    }
  });

  it('has the HTML of a sample with a line for each element, and leaves that of a code block as it is', () => {
    expect(htmlOf('x-table')).toContain(String.raw`"innerHTML": "<p>One</p>\n<p>Two</p>"`);
    expect(htmlOf('x-code-block')).toContain('"innerHTML": "<p>One</p><p>Two</p>"');
  });

  it('gives only the HTML to change for an item that is only classes', () => {
    expect(link).toContain('`.x-skip`');
    expect(link).toContain('"include": [\n        "HTML",');
  });

  it('puts a sample that lies over the page in a frame of its own', () => {
    expect(link).toContain('"inline": false');
    expect(table).not.toContain('"inline": false');
  });
});

it('shows the data of the components in the HTML of a sample, to change it', () => {
  const [first, ...others] = TABLE.samples;
  const inner = { list: { rows: [1] } };
  const item = { ...TABLE, samples: [{ name: 'One', html: '<x-list data-inner="list"></x-list>', ...first, inner }, ...others] };
  const text = storyFiles({ ...LIBRARY, items: [item] }).at(-1)?.text;
  expect(text).toContain('"innerSettings": {\n      "list": {\n        "rows": [\n          1');
});

it('shows an item with no tag and no class by its description alone', () => {
  const text = storyFiles({ ...LIBRARY, items: [{ ...SKIP_LINK, classes: NO_CLASSES }] }).at(-1)?.text;
  expect(text).toContain('"component": "A link."');
});

describe('the pages of the tokens', () => {
  it('show each token with both values on the page of its kind, and the styles of the text', () => {
    expect(textOf('tokens/spacing.stories.js')).toContain(
      '"property": "--x-space-100",\n      "description": "About space.100.",\n      "light": "1px",\n      "dark": "2px"',
    );
    expect(textOf('tokens/typography.stories.js')).toContain('"styles": [\n    "--x-type-body"\n  ]');
    expect(textOf('tokens/icons.stories.js')).toContain('"add"');
  });

  it('are never short of a token: one of an unknown kind stops the build', () => {
    expect(() => storyFiles({ ...LIBRARY, tokens: [token('smell.rose')] })).toThrow('No page of the browser shows the tokens smell.rose');
  });
});

it('counts what the library has on the first page', () => {
  expect(files[0]?.path).toBe('start/overview.stories.js');
  expect(files[0]?.text).toContain('"components": 2,\n  "categories": 2,\n  "examples": 0,\n  "tokens": 3,\n  "icons": 1');
});

it('takes the colors around a component from the library', () => {
  expect(pageStyles('x')).toContain('background: var(--x-color-background-canvas);');
});

it('has a page for an example, in a group beside the components, with its HTML and no setting', () => {
  const example = {
    title: 'Order form',
    group: 'Forms' as const,
    description: 'Made of `data-table`.',
    samples: [{ name: 'One', html: '<p>One</p><p>Two</p>' }],
  };
  const file = storyFiles({ ...LIBRARY, examples: [example] }).at(-1);
  expect(file?.path).toBe('examples/forms/order-form.stories.js');
  expect(file?.text).toContain("from '../../../show-sample.js'");
  expect(file?.text).toContain('"title": "Examples/Forms/Order form"');
  expect(file?.text).toContain(String.raw`"innerHTML": "<p>One</p>\n<p>Two</p>"`);
  expect(file?.text).not.toContain('"Settings"');
  expect(file?.text).toContain('Made of [`data-table`](?path=/docs/components-data-display-data-table--docs).');
  const use = { whenToUse: 'x', whenNotToUse: 'See `order-form`.', contentRules: 'x', accessibility: 'x', relatedItems: 'x' };
  const page = storyFiles({ ...LIBRARY, items: [{ ...SKIP_LINK, guidance: use }], examples: [example] }).at(-2)?.text;
  expect(page).toContain('See [`order-form`](?path=/docs/examples-forms-order-form--docs).');
});

const exampleOf = (tag: string) => ({ title: 'Orders', group: 'Pages' as const, description: 'Orders.', samples: [...samples('', tag)] });

describe('an example that is one component with its settings', () => {
  it('is drawn with its tag and its settings, and its page knows how to write their code', () => {
    const text = storyFiles({ ...LIBRARY, examples: [exampleOf('x-table')] }).at(-1)?.text ?? '';
    expect(JSON.parse(/Sample1 = (\{[\s\S]*?\n\});/.exec(text)?.[1] ?? '')).toEqual({
      name: 'One',
      args: { size: 'md', rows: [{ id: 'One' }], innerHTML: '' },
      parameters: { confection: { tag: 'x-table' }, controls: { include: ['HTML', 'Data in the HTML'] } },
    });
    expect(text).toContain('"x-table": {\n          "attributes": {\n            "size": "size"');
    expect(text).toContain('"x-sort"');
  });

  it('stops the build when no component has its tag', () => {
    expect(() => storyFiles({ ...LIBRARY, examples: [exampleOf('x-gone')] })).toThrow(
      'The example Orders uses the tag x-gone, which no component has',
    );
  });
});
