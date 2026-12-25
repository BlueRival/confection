// Draws the first page of the browser of a library: what the library has, and how to use the browser.
import { make } from './dom.ts';

/** What the library has. */
interface LibraryFacts {
  readonly prefix: string;
  readonly components: number;
  readonly categories: number;
  readonly tokens: number;
  readonly icons: number;
}

const point = (name: string, text: string): HTMLElement => make('li', '', make('strong', '', name), ` ${text}`);

/** The first page. */
export const showOverview = ({ prefix, components, categories, tokens, icons }: LibraryFacts): HTMLElement =>
  make(
    'div',
    'browser-page browser-text',
    make('h1', '', 'Component library'),
    make('p', '', 'Every component, token and icon of this library, in its own fonts, colors, corners and lines.'),
    make(
      'ul',
      '',
      point('Components:', `${components} components and layouts in ${categories} groups. Their HTML tags and classes start with ${prefix}-.`),
      point('Tokens:', `${tokens} named values, such as colors, text styles, spacing and corners.`),
      point('Icons:', `${icons} icons, each with its name, on the page Icons under Tokens.`),
    ),
    make('h2', '', 'Find a component'),
    make(
      'ul',
      '',
      point('Menu:', 'open a group under Components, or type a name in the search field.'),
      point('Docs:', 'the first page of each component says when to use it, when not to, and lists its settings, slots and events.'),
      point('Samples:', 'the other pages of a component each show one way to use it.'),
    ),
    make('h2', '', 'Try it out'),
    make(
      'ul',
      '',
      point('Controls:', 'open a sample and change its settings, data and HTML in the Controls panel. The sample changes at once.'),
      point('Actions:', 'the Actions panel lists the events that the component sends while you use it.'),
      point('Theme:', 'the Theme button in the toolbar switches between light and dark.'),
    ),
  );
