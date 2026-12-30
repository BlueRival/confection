// The links in the texts of the browser: the name of another item in a text leads to the page of that item, and the name of a token to the page of its
// kind. Only a name in code marks is a name. Decided here, without a file.
import type { Example } from '../../../spec-support/sample.ts';
import type { Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { titleOfTokenPage } from './token-stories.ts';

/** The name of a category as the menu shows it: `data-display` is `Data display`. */
export const labelOf = (category: string): string => (category.charAt(0).toUpperCase() + category.slice(1)).replaceAll('-', ' ');

/** The title of the page of an item, which is also its place in the menu. */
export const titleOf = ({ category, title }: Item): string => `Components/${labelOf(category)}/${title}`;

/**
 * The title of an item for the search of the menu, which reads names only: the title with the tags of the item after it, so that a person finds an item
 * by a tag. The menu shows the part before the colon.
 */
export const titleWithTags = (item: Item): string => `${titleOf(item)}: ${item.components.map(({ tag }) => tag).join(' ')}`.replace(/: $/, '');

/** The title of the page of an example: its place in the menu is under its group. */
export const titleOfExample = ({ title, group }: Pick<Example, 'title' | 'group'>): string => `Examples/${group}/${title}`;

/**
 * How a text names items. A text on the use of an item means an item by its bare name. A text of rules or of accessibility also names elements of HTML
 * and roles, such as a native `button`. A text on the code of an item also names its settings, so only a tag or a name of several words is an item there.
 */
export type Manner = 'use' | 'rules' | 'code';

/** Puts the links in a text on the page of `item`. */
export type Linker = (text: string, item: Pick<Item, 'id'>, manner: Manner) => string;

// Storybook makes the address of a page from its title in this way.
export const addressOf = (title: string): string =>
  title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');

const ALSO_HTML: ReadonlySet<string> = new Set(['button', 'combobox', 'fieldset', 'grid', 'heading', 'legend', 'select', 'table']);
const POINTS_TO_ITEM = /\b(?:follows|see|use|uses)(?: an?)? $/i;
const SAYS_NATIVE = /\bnative $/i;
const SAYS_SETTING = /^ (?:attribute|property|setting|slot)\b/;

/** One name in code marks, with the text on both sides of it. */
interface Mention {
  readonly name: string;
  readonly before: string;
  readonly after: string;
}

/** Whether a bare name, such as `table`, means the item with that name. */
function meansItem({ name, before, after }: Mention, manner: Manner): boolean {
  if (SAYS_NATIVE.test(before) || SAYS_SETTING.test(after)) {
    return false;
  }
  if (manner === 'code') {
    return name.includes('-');
  }
  return manner === 'use' || !ALSO_HTML.has(name) || POINTS_TO_ITEM.test(before);
}

/** The links of a library: to the page of every item by its name and by its tags, and to the page of every example and every token. */
export function linkerOf({ items, examples, tokens }: Pick<LibraryDescription, 'items' | 'examples' | 'tokens'>): Linker {
  const byName = new Map(items.map((item) => [item.id, item]));
  const byTag = new Map(items.flatMap((item) => item.components.map(({ tag }) => [tag, item] as const)));
  const pageOfToken = new Map(tokens.map((token) => [token.name, `?path=/story/${addressOf(`Tokens/${titleOfTokenPage(token)}`)}--all`]));

  const pageOfExample = new Map(examples.map((one) => [addressOf(one.title), `?path=/docs/${addressOf(titleOfExample(one))}--docs`]));

  const pageOf = (mention: Mention, own: Pick<Item, 'id'>, manner: Manner): string | undefined => {
    const bare = mention.name.replaceAll(/^<|>$/g, '');
    const item = byTag.get(bare) ?? (meansItem(mention, manner) ? byName.get(mention.name) : undefined);
    if (item === undefined) {
      return pageOfToken.get(mention.name) ?? pageOfExample.get(mention.name);
    }
    return item.id === own.id ? undefined : `?path=/docs/${addressOf(titleOf(item))}--docs`;
  };

  return (text, own, manner) =>
    text.replaceAll(/`([^`]+)`/g, (code: string, name: string, at: number) => {
      const page = pageOf({ name, before: text.slice(0, at), after: text.slice(at + code.length) }, own, manner);
      return page === undefined ? code : `[${code}](${page})`;
    });
}
