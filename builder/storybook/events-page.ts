// Draws the page of the events: how a page hears what a person does, a sample to try it with, and every event of the library.
import type { EventPage, EventRow, Sender } from '../builders/storybook/event-story.ts';
import { make } from './dom.ts';
import type { Content } from './dom.ts';

const code = (text: string): HTMLElement => make('code', '', text);
// A text with its names in code marks.
const marked = (text: string): Content => text.split('`').map((part, index) => (index % 2 === 1 ? code(part) : part));
const block = (...lines: readonly string[]): HTMLElement => make('pre', '', code(lines.join('\n')));
const table = (headings: readonly string[], rows: readonly (readonly Content[])[]): HTMLElement =>
  make(
    'table',
    'browser-table',
    make('thead', '', make('tr', '', ...headings.map((heading) => make('th', '', heading)))),
    make('tbody', '', ...rows.map((cells) => make('tr', '', ...cells.map((cell) => make('td', '', ...cell))))),
  );

function linkTo({ tag, page }: Sender): HTMLElement {
  const link = make('a', '', code(tag));
  link.setAttribute('href', `./${page}`);
  // This page stands in a frame, and the menu is around it.
  link.setAttribute('target', '_top');
  return link;
}

const listOf = (senders: readonly Sender[]): Content => senders.flatMap((one, index) => [...(index > 0 ? [', '] : []), linkTo(one)]);

// More names than this are folded.
const SHOWN = 6;
const sendersOf = (senders: readonly Sender[]): Content =>
  senders.length <= SHOWN ? listOf(senders) : [make('details', '', make('summary', '', `${senders.length} components`), ...listOf(senders))];

const eventTable = (rows: readonly EventRow[]): HTMLElement =>
  table(
    ['Event', 'When it is sent', 'Can be prevented', 'Sent by'],
    rows.map(({ name, description, cancelable, senders }) => [[code(name)], marked(description), [cancelable ? 'Yes' : 'No'], sendersOf(senders)]),
  );

const nameOf = (one: EventTarget | null | undefined): string => (one instanceof Element ? one.localName : '');

// The newest events that the sample shows.
const KEPT = 8;

function rowOf(event: Event): HTMLElement {
  const source: EventTarget | undefined = Reflect.get(event, 'source');
  const detail = event instanceof CustomEvent && event.detail !== null ? JSON.stringify(event.detail) : '';
  return make('tr', '', ...[event.type, nameOf(event.target), nameOf(source), detail].map((text) => make('td', '', code(text))));
}

// The sample: a card with two fields and a button, and a table that gets a line for each event that reaches the card.
function trySample(tags: NonNullable<EventPage['sample']>, names: readonly string[]): readonly HTMLElement[] {
  const card = document.createElement(tags.card);
  const [text, date, button] = [tags['text-input'], tags['date-picker'], tags.button].map((tag) => document.createElement(tag));
  text?.setAttribute('label', 'Name');
  date?.setAttribute('label', 'Start date');
  button?.append('Save');
  card.append(...[text, date, button].flatMap((one) => (one === undefined ? [] : [make('p', '', one)])));
  const heard = make('tbody', '');
  for (const name of names) {
    card.addEventListener(name, (event) => {
      heard.prepend(rowOf(event));
      [...heard.children].slice(KEPT).forEach((row) => row.remove());
    });
  }
  const headings = ['Event', 'event.target', 'event.source', 'event.detail'];
  const log = make('table', 'browser-table', make('thead', '', make('tr', '', ...headings.map((one) => make('th', '', one)))), heard);
  return [
    make('h2', '', 'Try it'),
    make('p', '', 'Type in the field, choose a date, and press the button. The table shows the last events that reached the card, the newest first.'),
    card,
    log,
  ];
}

const listening = (prefix: string): readonly HTMLElement[] => {
  const pascal = `${prefix.charAt(0).toUpperCase()}${prefix.slice(1)}`;
  return [
    make('h2', '', 'Listen to an event'),
    make('p', '', 'A component sends an event when a person does something with it. Your page adds a listener to the component:'),
    block(
      `const field = document.querySelector('${prefix}-text-input');`,
      `field.addEventListener('${prefix}-change', (event) => {`,
      '  console.log(event.detail.value);',
      '});',
    ),
    make('p', '', 'The frameworks have their own way to write the same listener:'),
    table(
      ['Framework', 'Listener'],
      [
        ['React, SolidJS', `<${pascal}TextInput on${pascal}Change={(event) => save(event.detail.value)} />`],
        ['Vue', `<${prefix}-text-input @${prefix}-change="(event) => save(event.detail.value)"></${prefix}-text-input>`],
        ['Angular', `<${prefix}-text-input (${prefix}-change)="save($event.detail.value)"></${prefix}-text-input>`],
        ['Ember', `<${pascal}TextInput @on${pascal}Change={{this.save}} />`],
      ].map(([framework = '', line = '']) => [[framework], [code(line)]]),
    ),
  ];
};

const carried = (): readonly HTMLElement[] => [
  make('h2', '', 'What an event carries'),
  table(
    ['Property', 'What it holds'],
    [
      ['event.target', 'The component that sent the event.'],
      [
        'event.source',
        'The smallest component that the person used. When a person picks a day in a date picker, the target is the date picker and the source is the calendar inside it. When a script caused the event, the source is the target.',
      ],
      ['event.detail', 'What happened, such as the new value. The page of each component lists what each of its events holds.'],
      ['event.currentTarget', 'The element that your listener is on.'],
    ].map(([name = '', text = '']) => [[code(name)], [text]]),
  ),
];

const travels = ({ prefix, stops }: EventPage): readonly HTMLElement[] => [
  make('h2', '', 'Where an event goes'),
  make(
    'ul',
    '',
    make('li', '', 'An event starts at the component that sends it and goes up through every component around it.'),
    make(
      'li',
      '',
      'It ends at the outermost component. The elements of your page around that component never hear it, so put the listener on a component.',
    ),
    make(
      'li',
      '',
      'A component can end the events from inside it earlier. ',
      ...(stops.length > 0 ? ['These do: ', ...listOf(stops), '.'] : ['None does so yet.']),
    ),
    make(
      'li',
      '',
      'A component that is made of smaller ones speaks for them. When it sends an event itself, the event of the same name from a part of it does not come out as well.',
    ),
    make('li', '', "The browser's own events, such as click and input, are not changed. They go through the whole page as always."),
  ),
  make('h2', '', 'Events of the same name from inside'),
  make(
    'p',
    '',
    'A component that holds others hears their events too. Tabs send an event when another tab opens, and a field in a tab sends one of the same name when its value changes. Compare the target when you want only the event of the tabs:',
  ),
  block(
    `tabs.addEventListener('${prefix}-change', (event) => {`,
    '  if (event.target === event.currentTarget) {',
    '    console.log(event.detail);',
    '  }',
    '});',
  ),
];

const lists = ({ prefix, common, fields, others }: EventPage): readonly HTMLElement[] => [
  make('h2', '', 'Events of every component that a person can use'),
  make(
    'p',
    '',
    ...marked(
      `The smallest component that was used sends them. One that is disabled or loading sends none. When the focus moves, the \`${prefix}-blur\` of the component that lost it comes before the \`${prefix}-focus\` of the one that got it.`,
    ),
  ),
  eventTable(common),
  make('h2', '', 'Events of every field'),
  make('p', '', ...marked(`Some other components send \`${prefix}-change\` as well, with a detail of their own. Their pages say what it holds.`)),
  eventTable(fields),
  make('h2', '', 'Events of single components'),
  make(
    'p',
    '',
    ...marked('To prevent what follows an event, call `event.preventDefault()` in your listener. It works for the events that say so here.'),
  ),
  eventTable(others),
];

/** The page of the events. */
export const showEvents = (page: EventPage): HTMLElement =>
  make(
    'div',
    'browser-page',
    make('h1', '', 'Events'),
    make(
      'p',
      '',
      'Events tell your page what a person does with a component, such as pressing a button or changing a field. This page says how to listen, what an event carries, where it goes, and which events there are.',
    ),
    ...listening(page.prefix),
    ...carried(),
    ...travels(page),
    ...(page.sample === undefined
      ? []
      : trySample(
          page.sample,
          [...page.common, ...page.fields, ...page.others].map(({ name }) => name),
        )),
    ...lists(page),
  );
