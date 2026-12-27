// Every file of the browser of a library that is made from its description: the first page, the pages of the tokens, the pages of the components, and the
// styles of the page around them. Decided here, without a file.
import type { LibraryDescription } from '../../boundaries/library-description.ts';
import { componentStories } from './component-stories.ts';
import { linkerOf } from './item-links.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';
import { tokenStories } from './token-stories.ts';

/** The folder of the browser in a built library, and the folder of the stories in it. */
export const BROWSER_FOLDER = 'storybook';
export const STORIES_FOLDER = 'stories';

// The first page: what the browser is for and where to find what.
const welcome = ({ items, tokens, icons, prefix }: LibraryDescription): StoryFile => ({
  path: 'start/overview.stories.js',
  text: [
    "import { showOverview } from '../../overview.js';",
    '',
    `export default { title: 'Overview', parameters: { controls: { disable: true } } };`,
    '',
    `const library = ${literal({
      prefix,
      components: items.length,
      categories: new Set(items.map(({ category }) => category)).size,
      tokens: tokens.length,
      icons: icons.length,
    })};`,
    "export const Overview = { name: 'Overview', render: () => showOverview(library) };",
    '',
  ].join('\n'),
});

/** The files of the stories. Their paths start in the folder of the stories. */
export function storyFiles(library: LibraryDescription): readonly StoryFile[] {
  const surroundings = { icons: library.icons, link: linkerOf(library) };
  return [welcome(library), ...tokenStories(library), ...library.items.map((item) => componentStories(item, surroundings))];
}

/** The module that Storybook loads in the page of every story. */
export const PREVIEW = `import '../styles.css';
import './page.css';
import { loadConfection } from '../html/confection.js';
import { LOOKS } from './looks.js';
import { parametersOf } from './preview-settings.js';

loadConfection();

export { decorators, globalTypes, initialGlobals } from './preview-settings.js';
export const parameters = parametersOf(LOOKS);
`;

/** The styles of what is around a component: its canvas has the page color, the text color and the text font of the library, light or dark. */
export const pageStyles = (prefix: string): string => `.sb-show-main,
.docs-story {
  background: var(--${prefix}-color-background-canvas);
  color: var(--${prefix}-color-text-primary);
  font-family: var(--${prefix}-font-family-text);
}
.browser-page {
  padding: 1.5rem;
  line-height: 1.5;
}
.browser-text {
  max-inline-size: 45rem;
}
.browser-text h1,
.browser-text h2 {
  margin-block: 2rem 0.5rem;
  font-family: var(--${prefix}-font-family-display);
  line-height: 1.2;
}
.browser-page code {
  font-family: var(--${prefix}-font-family-mono);
  font-size: 0.875rem;
}
.browser-table {
  inline-size: 100%;
  border-collapse: collapse;
}
.browser-table th,
.browser-table td {
  padding: 0.5rem 1rem 0.5rem 0;
  border-block-end: 1px solid var(--${prefix}-color-border-default);
  text-align: start;
  vertical-align: top;
}
.browser-value {
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.browser-drawing {
  display: block;
  box-sizing: border-box;
  block-size: 2rem;
  inline-size: 4rem;
  border: 1px solid var(--${prefix}-color-border-default);
}
.browser-specimen {
  margin-block-end: 1.5rem;
  overflow-wrap: anywhere;
}
.browser-icons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  gap: 1rem;
}
.browser-icons figure {
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  margin: 0;
  text-align: center;
}
.browser-icons span {
  font-size: 1.5rem;
}
`;
