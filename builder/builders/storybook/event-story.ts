// The page of the events in the browser of the library: every event of every component, taken from the description of the library. Decided here, without a file.
import type { Component, Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { addressOf, titleOf } from './item-links.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';

/** A component on the page, with the address of its own page. */
export interface Sender {
  readonly tag: string;
  readonly page: string;
}

/** One event: what most of its senders say of it, whether a page can prevent what follows, and its senders. */
export interface EventRow {
  readonly name: string;
  readonly description: string;
  readonly cancelable: boolean;
  readonly senders: readonly Sender[];
}

/** What the page of the events draws. */
export interface EventPage {
  readonly prefix: string;
  /** The events that every component that a person can press or move to has. */
  readonly common: readonly EventRow[];
  /** The events that every field has. */
  readonly fields: readonly EventRow[];
  readonly others: readonly EventRow[];
  /** The components at which the events from inside them end. */
  readonly stops: readonly Sender[];
  /** The tags of the live sample, when the library has them all. */
  readonly sample?: Readonly<Record<SampleTag, string>>;
}

const SAMPLE = ['card', 'text-input', 'date-picker', 'button'] as const;
type SampleTag = (typeof SAMPLE)[number];

const COMMON: readonly string[] = ['click', 'key-down', 'key-up', 'focus', 'blur'];
const FIELDS: readonly string[] = ['input', 'change', 'invalid'];

/** A component as the pages of the browser link to it. */
export const senderOf = (item: Item, { tag }: Component): Sender => ({ tag, page: `?path=/docs/${addressOf(titleOf(item))}--docs` });

interface Sent {
  readonly event: Component['events'][number];
  readonly sender: Sender;
}

// The text that most senders have for the event.
function usualText(sent: readonly Sent[]): string {
  const counts = Map.groupBy(sent, ({ event }) => event.description);
  return [...counts].toSorted(([, a], [, b]) => b.length - a.length)[0]?.[0] ?? '';
}

function rowsOf(sent: readonly Sent[]): readonly EventRow[] {
  return [...Map.groupBy(sent, ({ event }) => event.name)]
    .map(([name, all]) => ({
      name,
      description: usualText(all),
      cancelable: all.some(({ event }) => event.cancelable),
      senders: all.map(({ sender }) => sender),
    }))
    .toSorted((a, b) => a.name.localeCompare(b.name, 'en'));
}

/** What the page of the events says of a library. */
export function eventPageOf({ prefix, items }: LibraryDescription): EventPage {
  const components = items.flatMap((item) => item.components.map((component) => ({ component, sender: senderOf(item, component) })));
  const rows = rowsOf(components.flatMap(({ component, sender }) => component.events.map((event) => ({ event, sender }))));
  const named = (names: readonly string[]): readonly EventRow[] => names.flatMap((name) => rows.filter((row) => row.name === `${prefix}-${name}`));
  const [common, fields] = [named(COMMON), named(FIELDS)];
  const hasSample = SAMPLE.every((name) => components.some(({ sender }) => sender.tag === `${prefix}-${name}`));
  return {
    prefix,
    common,
    fields,
    others: rows.filter((row) => !common.includes(row) && !fields.includes(row)),
    stops: components.filter(({ component }) => component.stopsEvents === true).map(({ sender }) => sender),
    ...(hasSample && {
      sample: {
        card: `${prefix}-card`,
        'text-input': `${prefix}-text-input`,
        'date-picker': `${prefix}-date-picker`,
        button: `${prefix}-button`,
      },
    }),
  };
}

/** The file of the page of the events. */
export const eventStory = (library: LibraryDescription): StoryFile => ({
  path: 'events/events.stories.js',
  text: [
    "import { showEvents } from '../../events-page.js';",
    '',
    `export default { title: 'Events', parameters: { controls: { disable: true } } };`,
    '',
    `const page = ${literal(eventPageOf(library))};`,
    "export const Events = { name: 'Events', render: () => showEvents(page) };",
    '',
  ].join('\n'),
});
