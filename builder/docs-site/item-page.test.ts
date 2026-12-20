// The page of one item, for what the small library of write-site.test.ts does not have: several components, methods, parts and a token nobody knows.
import { describe, expect, it } from 'vitest';
import type { Component, Item } from '../boundaries/library-description.ts';
import { itemPage } from './item-page.ts';

const component = (tag: string, change: Partial<Component>): Component => ({
  tag,
  description: `About ${tag}.`,
  properties: [],
  events: [],
  methods: [],
  slots: [],
  parts: [],
  types: [],
  uses: [],
  ...change,
});
const TABS = component('cf-tabs', {
  properties: [{ name: 'items', type: 'string[]', description: 'The names.' }],
  events: [{ name: 'cf-change', detail: 'number', bubbles: true, cancelable: false, composed: true, description: 'After a choice.' }],
  methods: [{ name: 'select', signature: 'select(index: number) => Promise<void>', description: 'Chooses a tab.' }],
  types: [{ name: 'Tab', declaration: 'export interface Tab { label: string }' }],
});
const PANEL = component('cf-tabs-panel', {
  slots: [{ name: 'footer', description: 'Below the content.' }],
  parts: [{ name: 'body', description: 'The box of the content.' }],
});
const ITEM: Item = {
  id: 'tabs',
  title: 'Tabs',
  category: 'navigation',
  description: 'Panels in one place.',
  components: [TABS, PANEL],
  classes: { blocks: ['cf-tabs'], elements: [], variants: [] },
  tokens: [{ name: 'color.gone', uses: 1, properties: ['color'] }],
  samples: [{ name: 'Two panels', html: '<p>One</p>' }],
  guidance: { whenToUse: '- For views.', whenNotToUse: '', contentRules: '', accessibility: '', relatedItems: '' },
};
const code = (text: string): string => `<code class="cf-inline-code">${text}</code>`;
const { content } = itemPage(ITEM, {
  components: new Map([
    ['cf-tabs', TABS],
    ['cf-tabs-panel', PANEL],
  ]),
  addressOf: () => null,
  tokens: new Map(),
});

describe('the page of an item with several components', () => {
  it('has a reference for each component, with what the component is', () => {
    expect([...content.matchAll(/<h2[^>]*>(Reference[^<]*)</g)].map((match) => match[1])).toEqual(['Reference: cf-tabs', 'Reference: cf-tabs-panel']);
    expect(content).toContain('<p>About cf-tabs-panel.</p>');
  });

  it('names a slot, a part, a method and the detail of an event', () => {
    for (const name of ['footer', 'body']) {
      expect(content).toContain(`<tr><th scope="row">${code(name)}</th>`);
    }
    expect(content).toContain('<td>Chooses a tab.</td>');
    expect(content).toContain(`<td>${code('number')}</td><td>After a choice.</td>`);
  });

  it('gives a setting that HTML cannot set its name alone, and keeps a type that is exported already', () => {
    expect(content).toContain(`<tr><th scope="row">${code('items')}</th>`);
    expect(content).not.toContain('export type Tab =');
  });

  it('shows a token without a value by its name, and leaves out guidance that has no text', () => {
    expect(content).toContain(`<tr><th scope="row">${code('color.gone')}</th><td>${code('color')}</td><td></td></tr>`);
    expect([content.includes('When to use it'), content.includes('When not to use it')]).toEqual([true, false]);
  });
});
