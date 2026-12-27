// The pages of the tokens in the browser of the library, one for each kind of token, and the page of the icons. Every token of the library is on one of
// them: a token of a group with no page here stops the build. Decided here, without a file.
import type { LibraryDescription } from '../../boundaries/library-description.ts';
import { BuilderError } from '../../pipeline/builder-error.ts';
import { literal } from './story-file.ts';
import type { StoryFile } from './story-file.ts';

type Token = LibraryDescription['tokens'][number];

/** How a page draws its tokens. */
export type Drawing = 'color' | 'length' | 'corner' | 'line' | 'shadow' | 'text' | 'value';

/** One token on a page. */
export interface TokenRow {
  readonly name: string;
  readonly property: string;
  readonly description: string;
  readonly light: string;
  readonly dark: string;
}

/** The page of one kind of token, as the browser draws it. The styles of the text are the starts of the names of their custom properties. */
export interface TokenPage {
  readonly drawing: Drawing;
  readonly rows: readonly TokenRow[];
  readonly styles: readonly string[];
}

interface PageOfTokens {
  readonly title: string;
  readonly drawing: Drawing;
  /** The first parts of the names of its tokens. */
  readonly groups: readonly string[];
}

const PAGES: readonly PageOfTokens[] = [
  { title: 'Colors', drawing: 'color', groups: ['color'] },
  { title: 'Typography', drawing: 'text', groups: ['type', 'font'] },
  { title: 'Spacing', drawing: 'length', groups: ['space'] },
  { title: 'Sizes', drawing: 'length', groups: ['size', 'icon'] },
  { title: 'Corners', drawing: 'corner', groups: ['radius'] },
  { title: 'Lines', drawing: 'line', groups: ['border', 'focus'] },
  { title: 'Shadows', drawing: 'shadow', groups: ['shadow', 'elevation'] },
  { title: 'Motion', drawing: 'value', groups: ['motion'] },
  { title: 'Page layout', drawing: 'value', groups: ['breakpoint', 'grid', 'content', 'container', 'z', 'opacity'] },
];

const groupOf = ({ name }: Token): string => name.replace(/\..*/, '');

/** The title of the page that shows a token, or nothing when no page does. */
export const titleOfTokenPage = (token: Token): string | undefined => PAGES.find(({ groups }) => groups.includes(groupOf(token)))?.title;

const rowOf = ({ name, property, description, light, dark }: Token): TokenRow => ({
  name,
  property,
  description,
  light: light.value,
  dark: dark.value,
});

// The name of a style of text is the name of its tokens without the last part, and so is the start of its custom properties.
const FAMILY = '-font-family';
const stylesIn = (tokens: readonly Token[]): readonly string[] =>
  tokens.filter(({ style, property }) => style !== undefined && property.endsWith(FAMILY)).map(({ property }) => property.slice(0, -FAMILY.length));

const fileName = (title: string): string => title.toLowerCase().replaceAll(' ', '-');

const storyFile = (title: string, draw: string, data: object): StoryFile => ({
  path: `tokens/${fileName(title)}.stories.js`,
  text: [
    `import { ${draw} } from '../../token-pages.js';`,
    '',
    `export default { title: 'Tokens/${title}', parameters: { controls: { disable: true } } };`,
    '',
    `const page = ${literal(data)};`,
    `export const All = { name: '${title}', render: () => ${draw}(page) };`,
    '',
  ].join('\n'),
});

/** The files of the pages of the tokens and of the icons. */
export function tokenStories({ prefix, tokens, icons }: LibraryDescription): readonly StoryFile[] {
  const lost = tokens.filter((token) => titleOfTokenPage(token) === undefined);
  if (lost.length > 0) {
    throw new BuilderError(`No page of the browser shows the tokens ${lost.map(({ name }) => name).join(', ')}`);
  }
  const pages = PAGES.map(({ title, drawing, groups: shown }) => {
    const on = tokens.filter((token) => shown.includes(groupOf(token)));
    return storyFile(title, 'showTokens', { drawing, rows: on.map(rowOf), styles: stylesIn(on) } satisfies TokenPage);
  });
  return [...pages, storyFile('Icons', 'showIcons', { prefix, icons })];
}
