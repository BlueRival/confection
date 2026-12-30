// The parts that the written pages of the browser share: texts with names in them, tables, blocks of code, and links to the pages of components.
import type { Sender } from '../builders/storybook/event-story.ts';
import { make } from './dom.ts';
import type { Content } from './dom.ts';

export const code = (text: string): HTMLElement => make('code', '', text);

/** A text with its names in code marks. */
export const marked = (text: string): Content => text.split('`').map((part, index) => (index % 2 === 1 ? code(part) : part));

export const block = (...lines: readonly string[]): HTMLElement => make('pre', '', code(lines.join('\n')));

export const table = (headings: readonly string[], rows: readonly (readonly Content[])[]): HTMLElement =>
  make(
    'table',
    'browser-table',
    make('thead', '', make('tr', '', ...headings.map((heading) => make('th', '', heading)))),
    make('tbody', '', ...rows.map((cells) => make('tr', '', ...cells.map((cell) => make('td', '', ...cell))))),
  );

function linkTo({ tag, page }: Sender): HTMLElement {
  const link = make('a', '', code(tag));
  link.setAttribute('href', `./${page}`);
  // The page stands in a frame, and the menu is around it.
  link.setAttribute('target', '_top');
  return link;
}

/** The components, each a link to its page. */
export const listOf = (senders: readonly Sender[]): Content => senders.flatMap((one, index) => [...(index > 0 ? [', '] : []), linkTo(one)]);
