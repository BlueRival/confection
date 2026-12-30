// Every file of the browser of a library that is made from its description: the first page, the pages of the tokens, the pages of the components, and the
// styles of the page around them. Decided here, without a file.
import type { LibraryDescription } from '../../boundaries/library-description.ts';
import { componentStories, exampleStories } from './component-stories.ts';
import { chartStories } from './chart-story.ts';
import { eventStory } from './event-story.ts';
import { linkerOf } from './item-links.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';
import { tokenStories } from './token-stories.ts';

/** The folder of the browser in a built library, and the folder of the stories in it. */
export const BROWSER_FOLDER = 'storybook';
export const STORIES_FOLDER = 'stories';

// The first page: what the browser is for and where to find what.
const welcome = ({ items, examples, tokens, icons, prefix }: LibraryDescription): StoryFile => ({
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
      examples: examples.length,
      tokens: tokens.length,
      icons: icons.length,
    })};`,
    "export const Overview = { name: 'Overview', render: () => showOverview(library) };",
    '',
  ].join('\n'),
});

/** The files of the stories. Their paths start in the folder of the stories. */
export function storyFiles(library: LibraryDescription): readonly StoryFile[] {
  const surroundings = { icons: library.icons, components: library.items.flatMap(({ components }) => components), link: linkerOf(library) };
  const pages = library.items.map((item) => componentStories(item, surroundings));
  return [
    welcome(library),
    eventStory(library),
    ...tokenStories(library),
    ...chartStories(library),
    ...pages,
    ...library.examples.map((example) => exampleStories(example, surroundings)),
  ];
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

// The kinds of code that Storybook marks, each with the color that the code block of the library has for it.
const CODE_COLORS: readonly (readonly [string, string])[] = [
  ['tag', 'tag'],
  ['attr-name', 'attribute'],
  ['attr-value', 'string'],
  ['string', 'string'],
  ['selector', 'keyword'],
  ['atrule', 'keyword'],
  ['keyword', 'keyword'],
  ['boolean', 'number'],
  ['number', 'number'],
  ['function', 'function'],
  ['property', 'property'],
  ['string-property', 'property'],
  ['property-access', 'property'],
  ['comment', 'comment'],
  ['punctuation', 'punctuation'],
  ['operator', 'punctuation'],
];

// The code of a sample, in the colors of the library for code.
const codeStyles = (prefix: string): string => `.browser-bar ~ div > div {
  background: none;
}
.browser-bar ~ div pre,
.browser-bar ~ div pre * {
  color: var(--${prefix}-color-text-primary);
}
${CODE_COLORS.map(([mark, name]) => `.browser-bar ~ div pre .token.${mark} {\n  color: var(--${prefix}-code-block-syntax-${name});\n}\n`).join('')}`;

// The edges of the window of a sample, which a person drags. The rule for a frame fills the window with it, whatever height the story asks for.
const windowStyles = (prefix: string): string => `[data-window] {
  box-sizing: border-box;
  padding-inline-end: 1rem;
}
[data-window] > [role='toolbar'] {
  inset-inline-end: 1rem;
  inline-size: auto;
}
.browser-bar {
  position: relative;
  block-size: 1.75rem;
  margin-inline-end: -1rem;
  border-block-start: 1px solid var(--${prefix}-color-border-default);
}
.browser-bar ~ div {
  margin-inline-end: -1rem;
  border-block-start: 2px solid var(--${prefix}-color-border-strong);
  background: var(--${prefix}-color-background-surface);
}
.browser-bar ~ div::before {
  display: block;
  padding: 0.75rem 1.25rem 0;
  color: var(--${prefix}-color-text-secondary);
  font: 600 0.8125rem/1.5 var(--${prefix}-font-family-text);
  content: 'Code';
}
${codeStyles(prefix)}.sbdocs pre {
  font-variant-ligatures: none;
}
[data-window='sized'] .docs-story {
  box-sizing: border-box;
}
[data-window='sized'] .docs-story:has(iframe) :is(div, iframe) {
  block-size: 100% !important;
}
.browser-edge {
  position: absolute;
  z-index: 1;
  inset: auto 0 0 auto;
  display: grid;
  place-items: center;
  background: var(--${prefix}-color-background-surface-subtle);
  touch-action: none;
}
.browser-edge::before {
  border-radius: 1rem;
  background: var(--${prefix}-color-border-strong);
  content: '';
}
.browser-edge-width {
  inset-block: 0 auto;
  inline-size: 1rem;
  cursor: ew-resize;
}
.browser-edge-width::before {
  block-size: 2rem;
  inline-size: 4px;
}
.browser-edge-height {
  inset-inline: 0 1rem;
  block-size: 1.75rem;
  cursor: ns-resize;
}
.browser-edge-height::before {
  block-size: 4px;
  inline-size: 2rem;
}
.browser-edge-both {
  block-size: 1.75rem;
  inline-size: 1rem;
  cursor: nwse-resize;
}
.browser-edge:hover::before,
.browser-edge:focus-visible::before {
  background: var(--${prefix}-color-text-link);
}
.browser-edge:focus-visible {
  outline: 2px solid var(--${prefix}-color-border-focus);
  outline-offset: -2px;
}
.browser-measure {
  position: absolute;
  z-index: 2;
  inset: auto auto 0 0.75rem;
  display: flex;
  gap: 0.75rem;
  align-items: center;
  block-size: 1.75rem;
  color: var(--${prefix}-color-text-secondary);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.browser-reset {
  display: none;
  padding: 0.125rem 0.375rem;
  border: 0;
  background: none;
  color: var(--${prefix}-color-text-link);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
  pointer-events: auto;
}
[data-window='sized'] .browser-reset {
  display: block;
}
textarea[id$='-innerHTML'] {
  min-inline-size: 18rem;
  max-block-size: 24rem;
  overflow: auto;
  font-family: var(--${prefix}-font-family-mono);
  font-size: 0.8125rem;
  font-variant-ligatures: none;
  white-space: pre;
}
`;

/** The styles of what is around a component: its canvas has the page color, the text color and the text font of the library, light or dark. */
export const pageStyles = (prefix: string): string => `${windowStyles(prefix)}.sb-show-main,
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
.browser-page :is(p, ul) {
  max-inline-size: 45rem;
}
.browser-page :is(h1, h2) {
  margin-block: 2rem 0.5rem;
  font-family: var(--${prefix}-font-family-display);
  line-height: 1.2;
}
.browser-page a {
  color: var(--${prefix}-color-text-link);
}
.browser-page code {
  font-family: var(--${prefix}-font-family-mono);
  font-size: 0.875rem;
  font-variant-ligatures: none;
}
.browser-table {
  margin-block: 1rem;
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
.browser-table td:first-child code {
  white-space: nowrap;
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
.browser-page .browser-palettes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
  gap: 2rem;
}

.browser-page .browser-choices {
  margin-block-end: 1.5rem;
  max-inline-size: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  align-items: center;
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
