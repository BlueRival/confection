// The page of the events: every event once, with the components that send it, and the components at which events end.
import { describe, expect, it } from 'vitest';
import type { Component, Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { eventPageOf, eventStory } from './event-story.ts';

const NO_CLASSES = { blocks: [], elements: [], variants: [] };
const event = (name: string, description: string, cancelable = false) => ({
  name,
  detail: 'void',
  bubbles: true,
  cancelable,
  composed: true,
  description,
});
const component = (tag: string, events: Component['events'], more: Partial<Component> = {}): Component => ({
  tag,
  description: 'x',
  properties: [],
  methods: [],
  slots: [],
  parts: [],
  types: [],
  uses: [],
  events,
  ...more,
});
const itemOf = (id: string, ...components: readonly Component[]): Item => ({
  id,
  title: id,
  category: 'inputs',
  classes: NO_CLASSES,
  tokens: [],
  samples: ['1', '2', '3'].map((name) => ({ name, html: '<hr>' })),
  description: 'x',
  components,
});
const libraryOf = (...items: readonly Item[]): LibraryDescription => ({
  prefix: 'x',
  baseClasses: NO_CLASSES,
  icons: ['add'],
  examples: [],
  tokens: [],
  palette: [],
  codeColors: [],
  items,
});

const press = event('x-click', 'Pressed.', true);
const LIBRARY = libraryOf(
  itemOf('button', component('x-button', [press])),
  itemOf('text-input', component('x-text-input', [press, event('x-change', 'Changed.')])),
  itemOf('tabs', component('x-tabs', [event('x-change', 'Changed.'), event('x-move', 'Moved.')], { stopsEvents: true })),
  itemOf('table', component('x-table', [event('x-change', 'Another row.')])),
);

describe('the page of the events', () => {
  it('lists each event once with its usual text and all its senders, the common ones and those of fields apart', () => {
    const { common, fields, others } = eventPageOf(LIBRARY);
    expect(common.map(({ name, cancelable, senders }) => [name, cancelable, senders.map(({ tag }) => tag)])).toEqual([
      ['x-click', true, ['x-button', 'x-text-input']],
    ]);
    expect(fields.map(({ name, description, senders }) => [name, description, senders.length])).toEqual([['x-change', 'Changed.', 3]]);
    expect(others.map(({ name }) => name)).toEqual(['x-move']);
  });

  it('names the components that end events, each with its page', () => {
    expect(eventPageOf(LIBRARY).stops).toEqual([{ tag: 'x-tabs', page: '?path=/docs/components-inputs-tabs--docs' }]);
  });

  it('has the live sample only when the library has its components', () => {
    expect(eventPageOf(LIBRARY).sample).toBeUndefined();
    const all = ['card', 'text-input', 'date-picker', 'button'].map((id) => itemOf(id, component(`x-${id}`, [])));
    expect(eventPageOf(libraryOf(...all)).sample).toMatchObject({ card: 'x-card', button: 'x-button' });
  });

  it('is a file of its own in the menu', () => {
    const { path, text } = eventStory(LIBRARY);
    expect(path).toBe('events/events.stories.js');
    expect(text).toContain("title: 'Events'");
  });
});
