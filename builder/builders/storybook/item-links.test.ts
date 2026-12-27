// The links in the texts of the browser: which names lead to a page, which stay words, and where a link leads.
import { describe, expect, it } from 'vitest';
import type { Item, LibraryDescription } from '../../boundaries/library-description.ts';
import { linkerOf } from './item-links.ts';

const NO_CLASSES = { blocks: [], elements: [], variants: [] };
const item = (id: string, title: string, category: string): Item => ({
  id,
  title,
  category,
  classes: NO_CLASSES,
  tokens: [],
  samples: [],
  description: '',
  components: [{ tag: `x-${id}`, description: '', properties: [], events: [], methods: [], slots: [], parts: [], types: [], uses: [] }],
});
const TOAST = item('toast', 'Toast', 'feedback');
const items = [TOAST, item('table', 'Table', 'data-display'), item('error-state', 'Error state', 'feedback'), item('legend', 'Legend', 'charts')];
const token = (name: string): LibraryDescription['tokens'][number] => ({
  name,
  property: `--x-${name}`,
  type: 'color',
  description: '',
  light: { value: '#000' },
  dark: { value: '#fff' },
});
const link = linkerOf({ items, examples: [], tokens: [token('color.text.primary'), token('grid.columns')] });

const TABLE = '[`table`](?path=/docs/components-data-display-table--docs)';
const ERROR = '[`error-state`](?path=/docs/components-feedback-error-state--docs)';

describe('a text on the use of an item', () => {
  it.each([
    ['a name', 'use `table`.', `use ${TABLE}.`],
    ['each of several names', '- `error-state`, `table`: the parts.', `- ${ERROR}, ${TABLE}: the parts.`],
    ['a token', 'on `color.text.primary`', 'on [`color.text.primary`](?path=/story/tokens-colors--all)'],
    ['a token on a page with a name of two words', '`grid.columns`', '[`grid.columns`](?path=/story/tokens-page-layout--all)'],
  ])('links %s', (_, text, linked) => {
    expect(link(text, TOAST, 'use')).toBe(linked);
  });

  it.each([
    ['its own name', 'A `toast` or `x-toast`.'],
    ['a name without code marks', 'A table.'],
    ['code that names nothing in the library', '`aria-label` and `color.unknown`'],
    ['an element of HTML', 'a native `table`'],
    ['a setting', 'the `legend` attribute and the `legend` slot'],
  ])('leaves %s as it is', (_, text) => {
    expect(link(text, TOAST, 'use')).toBe(text);
  });
});

describe('a text of rules', () => {
  it('links a name that is also a word of HTML only where the text points to the item', () => {
    expect(link('Use a `table`. See `table`.', TOAST, 'rules')).toBe(`Use a ${TABLE}. See ${TABLE}.`);
    expect(link('A `table` with a caption.', TOAST, 'rules')).toBe('A `table` with a caption.');
    expect(link('An `error-state` in a card.', TOAST, 'rules')).toBe(`An ${ERROR} in a card.`);
  });
});

describe('a text on the code of an item', () => {
  it('links a tag, with and without its brackets, and a name of several words', () => {
    expect(link('`x-table`, `<x-table>`, `error-state`', TOAST, 'code')).toBe(
      `[\`x-table\`](?path=/docs/components-data-display-table--docs), [\`<x-table>\`](?path=/docs/components-data-display-table--docs), ${ERROR}`,
    );
  });

  it('leaves a name of one word, which may be a setting or a value', () => {
    expect(link('`detail.reason` is `table` or `legend`', TOAST, 'code')).toBe('`detail.reason` is `table` or `legend`');
  });
});
