// Draws the first page of the browser of a library: what the library has, and how to use the browser.
import { make } from './dom.ts';

/** What the library has. */
interface LibraryFacts {
  readonly prefix: string;
  readonly components: number;
  readonly categories: number;
  readonly examples: number;
  readonly tokens: number;
  readonly icons: number;
}

const point = (name: string, text: string): HTMLElement => make('li', '', make('strong', '', name), ` ${text}`);

/** The first page. */
export const showOverview = ({ prefix, components, categories, examples, tokens, icons }: LibraryFacts): HTMLElement =>
  make(
    'div',
    'browser-page browser-text',
    make('h1', '', 'Component library'),
    make('p', '', "Browse every component, token and icon. The samples use your brand's fonts, colors, corners and lines."),
    make(
      'ul',
      '',
      point('Components:', `${components} components and layouts in ${categories} groups. HTML tags and CSS classes use the ${prefix}- prefix.`),
      point('Examples:', `Whole layouts made of components, with their HTML to copy. There ${examples === 1 ? 'is 1' : `are ${examples}`}.`),
      point('Tokens:', `${tokens} named values, such as colors, text styles, spacing and corners.`),
      point('Icons:', `Under Tokens, the Icons page lists all ${icons} icons by name.`),
    ),
    make('h2', '', 'Find a component'),
    make(
      'ul',
      '',
      point('Menu:', 'Open a group under Components or search by name.'),
      point('Docs:', 'See when to use or avoid a component. Check its settings, slots and events.'),
      point('Events:', 'The Events page says how your page hears what a person does, and lists every event.'),
      point('Samples:', 'Each entry after Docs shows a live sample.'),
    ),
    make('h2', '', 'Test a component'),
    make(
      'ul',
      '',
      point('Controls:', "Edit settings, data or HTML on the Docs page or in a sample's Controls panel. The sample changes at once."),
      point('Actions:', 'See which events the component sends as you use it.'),
      point('Theme:', 'Switch between light and dark in the toolbar.'),
    ),
  );
