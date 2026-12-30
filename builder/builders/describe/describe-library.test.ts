import { describe, expect, it } from 'vitest';
import { sourceItemsSchema } from '../../boundaries/library-description.ts';
import { stencilDocsSchema } from '../../boundaries/stencil-docs.ts';
import type { StencilDocs } from '../../boundaries/stencil-docs.ts';
import { describeLibrary } from './describe-library.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const NONE = { blocks: [], elements: [], variants: [] };
const samples = ['One', 'Two', 'Three'].map((name) => ({ name, html: '<hr>' }));
const items = sourceItemsSchema.parse({
  prefix: 'zz',
  baseClasses: NONE,
  icons: ['menu'],
  tokens: [
    { name: 'space.4', property: '--zz-space-4', type: 'dimension', description: 'A space.', light: { value: '16px' }, dark: { value: '16px' } },
  ],
  palette: [],
  codeColors: [{ kind: 'comment', property: '--zz-code-block-syntax-comment', light: { value: '#555555' }, dark: { value: '#AAAAAA' } }],
  examples: [],
  items: [
    { id: 'tabs', title: 'Tabs', category: 'navigation', classes: NONE, tokens: [{ name: 'space.4', uses: 2, properties: ['gap'] }], samples },
    {
      id: 'divider',
      title: 'Divider',
      category: 'content',
      description: 'A line.',
      classes: { ...NONE, blocks: ['zz-divider'] },
      tokens: [],
      samples,
    },
  ],
});

const SIZE = 'src/components/navigation/tabs/tabs.tsx::Size';
const prop = {
  name: 'size',
  type: '"lg" | "md" | "sm"',
  attr: 'size',
  docs: 'The size.',
  default: "'md'",
  values: ['lg', 'md', 'sm'].map((value) => ({ type: 'string', value })),
  complexType: { original: 'Size', references: { Size: { id: SIZE } } },
};
const component = {
  filePath: '.build/src/components/navigation/tabs/tabs.tsx',
  tag: 'zz-tabs',
  docs: 'A row of\ntabs.',
  props: [prop],
  events: [],
  methods: [],
  slots: [],
  parts: [],
  dependencies: ['zz-icon'],
};
const panel = { ...component, filePath: 'src/components/navigation/tabs/tabs-panel.tsx', tag: 'zz-tabs-panel', docs: 'One panel.', props: [] };
const docsOf = (...components: JsonValue[]) =>
  stencilDocsSchema.parse({ components, typeLibrary: { [SIZE]: { declaration: "export type Size = 'sm' | 'md' | 'lg';", path: '/a/b' } } });
const describeWith = (docs: StencilDocs) => describeLibrary(items, docs, new Map());
const describeTabs = (changes: object) => describeWith(docsOf({ ...component, ...changes })).items[0];
const settingOf = (changes: object) => describeTabs({ props: [{ ...prop, ...changes }] })?.components[0]?.properties[0];

describe('describeLibrary', () => {
  it('hands on the custom properties of the library, and the tokens that an item reads', () => {
    const {
      tokens,
      palette,
      codeColors,
      items: [tabs],
    } = describeWith(docsOf(component));
    expect({ tokens, palette, codeColors }).toEqual({ tokens: items.tokens, palette: items.palette, codeColors: items.codeColors });
    expect(tabs?.tokens).toEqual(items.items[0]?.tokens);
  });

  it('says of a component that ends the events from inside it, and of no other', () => {
    expect(describeTabs({ docsTags: [{ name: 'stopsEvents' }] })?.components[0]?.stopsEvents).toBe(true);
    expect(describeTabs({ docsTags: [{ name: 'part' }] })?.components[0]).not.toHaveProperty('stopsEvents');
  });

  it('gives an item its components, the one named after it first, and takes its description from that one', () => {
    const [tabs] = describeWith(docsOf(panel, component)).items;
    expect(tabs?.components.map((one) => one.tag)).toEqual(['zz-tabs', 'zz-tabs-panel']);
    expect(tabs?.description).toBe('A row of tabs.');
    expect(tabs?.components[0]?.uses).toEqual(['zz-icon']);
  });

  it('keeps an item that is only classes, with the description of its stylesheet', () => {
    expect(describeWith(docsOf(component)).items[1]).toEqual({ ...items.items[1], components: [] });
  });

  it('describes the events, methods, slots and parts of a component, each text on one line', () => {
    const complexType = { original: 'void', references: {} };
    const event = {
      event: 'zzChange',
      detail: 'string\n| null',
      bubbles: true,
      cancelable: false,
      composed: true,
      docs: 'A tab\nopened.',
      complexType,
    };
    const method = { name: 'open', signature: 'open(id: string)\n=> Promise<void>', docs: 'Opens\na tab.', complexType };
    const changes = {
      events: [event],
      methods: [method],
      slots: [{ name: 'end', docs: 'After\nthe tabs.' }],
      parts: [{ name: 'row', docs: 'The\nrow.' }],
    };
    expect(describeTabs(changes)?.components[0]).toMatchObject({
      events: [{ name: 'zzChange', detail: 'string | null', bubbles: true, cancelable: false, composed: true, description: 'A tab opened.' }],
      methods: [{ name: 'open', signature: 'open(id: string) => Promise<void>', description: 'Opens a tab.' }],
      slots: [{ name: 'end', description: 'After the tabs.' }],
      parts: [{ name: 'row', description: 'The row.' }],
    });
  });

  it('gives a setting its values in the order of the source, with its type and the declaration of that type', () => {
    expect(describeTabs({})?.components[0]).toMatchObject({
      properties: [{ name: 'size', attribute: 'size', type: 'Size', values: ['sm', 'md', 'lg'], default: 'md', description: 'The size.' }],
      types: [{ name: 'Size', declaration: "export type Size = 'sm' | 'md' | 'lg';" }],
    });
  });

  it('gives the fixed values of a setting that also takes other names', () => {
    const values = [{ type: 'string', value: 'info' }, { type: 'string', value: 'error' }, { type: 'string & Record<never, never>' }];
    const setting = settingOf({ type: 'string', values, complexType: { original: "'error' | 'info' | Name", references: {} } });
    expect(setting).toMatchObject({ values: ['error', 'info'] });
  });

  it('gives no values to a setting that takes any text', () => {
    expect(settingOf({ type: 'string', values: [{ type: 'string' }], complexType: { original: 'string', references: {} } })).not.toHaveProperty(
      'values',
    );
  });

  it.each([
    ['true', true],
    ['3', 3],
    ["''", ''],
    ["'Note: a, b'", 'Note: a, b'],
    ['[]', []],
    ["[\n  { value: 'a', label: 'A b' },\n]", [{ value: 'a', label: 'A b' }]],
  ])('reads the default %s', (text, value) => {
    expect(settingOf({ default: text })?.default).toEqual(value);
  });

  it.each([[undefined], ['undefined'], ['null'], ['structuredClone(DEFAULTS.links)']])('gives no default for %s', (text) => {
    expect(settingOf({ default: text })).not.toHaveProperty('default');
  });

  it('stops at a component that belongs to no item', () => {
    expect(() => describeWith(docsOf(component, { ...component, filePath: 'src/components/navigation/menu/menu.tsx', tag: 'zz-menu' }))).toThrow(
      'zz-menu',
    );
  });

  it('stops at an item with no description, and at a component with a setting that has none', () => {
    expect(() => describeWith(docsOf({ ...panel, filePath: 'src/components/content/divider/divider.tsx', tag: 'zz-divider' }))).toThrow('tabs');
    expect(() => describeTabs({ props: [{ ...prop, docs: '' }] })).toThrow('description');
  });
});
