// The documentation site of a small library: two items, one with a component and one that is only classes. library-tests/docs-site.test.ts opens the
// site of the whole library in the browsers.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Component, Item, LibraryDescription } from '../boundaries/library-description.ts';
import type { Sample } from '../../spec-support/sample.ts';
import { removeWhole } from '../pipeline/remove-tree.ts';
import { writeSite } from './write-site.ts';

const NO_CLASSES = { blocks: [], elements: [], variants: [] };
const DIALOG: Component = {
  tag: 'cf-modal-dialog',
  description: 'A dialog.',
  properties: [
    { name: 'closeLabel', attribute: 'close-label', type: 'string', default: 'Close', description: 'The name of the button.' },
    { name: 'open', attribute: 'open', type: 'boolean', default: false, description: 'Whether it is open.' },
    { name: 'icon', attribute: 'icon', type: 'IconName', description: 'The icon.' },
  ],
  events: [{ name: 'cf-close', detail: 'void', bubbles: true, cancelable: false, composed: true, description: 'After it closes.' }],
  methods: [],
  slots: [{ name: '', description: 'The content, such as a `card`.' }],
  parts: [],
  types: [
    { name: 'IconName', declaration: "'add' | 'info'" },
    { name: 'Size', declaration: "'sm' | 'lg'" },
  ],
  uses: [],
};
const threeOf = (sample: Sample): Sample[] => [1, 2, 3].map((number) => ({ ...sample, name: `${sample.name} ${number}` }));
const ITEMS: readonly Item[] = [
  {
    id: 'modal-dialog',
    title: 'Modal dialog',
    category: 'overlays',
    description: 'A window over the page. Use `card` inside `modal-dialog`.',
    components: [DIALOG],
    classes: { ...NO_CLASSES, blocks: ['cf-modal-dialog'] },
    tokens: [{ name: 'color.text', uses: 1, properties: ['color'] }],
    samples: threeOf({ name: 'A question', tag: 'cf-modal-dialog', settings: { closeLabel: '</script>', open: true }, html: '<p>Sure?</p>' }),
    guidance: {
      whenToUse: '- For a question.',
      whenNotToUse: '- For news.',
      contentRules: '- Ask.',
      accessibility: '- Escape closes it.',
      relatedItems: '- `card`',
    },
  },
  {
    id: 'card',
    title: 'Card',
    category: 'data-display',
    description: 'A box.',
    components: [],
    classes: { ...NO_CLASSES, blocks: ['cf-card'] },
    tokens: [],
    samples: threeOf({ name: 'A box', html: '<div class="cf-card">Box</div>' }),
  },
];
const LIBRARY = {
  prefix: 'cf',
  baseClasses: NO_CLASSES,
  icons: ['add', 'info'],
  items: ITEMS,
  palette: [],
  codeColors: [{ kind: 'keyword', property: '--cf-code-keyword', light: { value: '#111111' }, dark: { value: '#eeeeee' } }],
  tokens: [
    {
      name: 'color.text',
      property: '--cf-color-text',
      type: 'color',
      light: { value: '#111111' },
      dark: { value: '#eeeeee' },
      description: 'All text.',
    },
  ],
} satisfies LibraryDescription;
const README = [
  '# confection',
  '',
  '<img src="https://example.com/mascot.png" alt="The mascot" width="180" align="right">',
  '',
  '[![Tests](https://example.com/badge.svg)](https://example.com/tests)',
  '',
  '**Components for any brand.**',
  '',
  '- **Typed:** each wrapper.',
  '',
  '<br clear="right">',
  '',
  '## Install',
  '',
  'Install it.',
  '',
  '## Command and functions',
  '',
  '| Function | What it does |',
  '| --- | --- |',
  '| [`a`](#a) | Does a. |',
  '',
  '## Usage',
  '',
  'Use it.',
  '',
  '```html',
  '<cf-button>Save</cf-button>',
  '```',
  '',
  '## Versions and Support',
  '',
  '| Version | Branch |',
  '',
  '## Contribute',
  '',
  'Run the tests.',
  '',
  '## License',
  '',
  'MIT.',
  '',
].join('\n');

const code = (text: string): string => `<code class="cf-inline-code">${text}</code>`;

describe('the documentation site', () => {
  let base: string;
  let count: number;
  const read = (file: string): string => fs.readFileSync(path.join(base, 'site', file), 'utf8');
  const titles = (file: string): (string | undefined)[] => [...read(file).matchAll(/<h2[^>]*>([^<]*)</g)].map((match) => match[1]);
  const put = (file: string, text: string): void => {
    fs.mkdirSync(path.dirname(path.join(base, file)), { recursive: true });
    fs.writeFileSync(path.join(base, file), text);
  };

  beforeAll(async () => {
    base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'docs-site-')));
    put('dist/library.json', JSON.stringify(LIBRARY));
    for (const file of ['components/cf-modal-dialog.js', 'components/cf-modal-dialog.js.map', 'components/cf-modal-dialog.d.ts', 'fonts/fonts.css']) {
      put(`dist/${file}`, '');
    }
    put('README.md', README);
    put('site/removed-item.html', 'from an earlier build');
    count = await writeSite({ dist: path.join(base, 'dist'), readme: path.join(base, 'README.md'), out: path.join(base, 'site') });
  });
  afterAll(() => removeWhole(base));

  it('has the general pages and one for each item, and nothing of an earlier build', () => {
    const pages = fs
      .readdirSync(path.join(base, 'site'))
      .filter((file) => file.endsWith('.html'))
      .toSorted();
    expect([count, pages]).toEqual([6, ['card.html', 'components.html', 'icons.html', 'index.html', 'modal-dialog.html', 'tokens.html']]);
  });

  it('brings the code and the styles of the library, without maps and types', () => {
    expect(fs.readdirSync(path.join(base, 'site/library'), { recursive: true }).toSorted()).toEqual([
      'components',
      'components/cf-modal-dialog.js',
      'fonts',
      'fonts/fonts.css',
    ]);
  });

  it('lists every page in the menu, each item under its category', () => {
    expect(JSON.parse(read('menu.json')).map((entry: { category: string; file: string }) => `${entry.category}: ${entry.file}`)).toEqual([
      'Start here: index.html',
      'Start here: components.html',
      'Start here: icons.html',
      'Start here: tokens.html',
      'Overlays: modal-dialog.html',
      'Data display: card.html',
    ]);
  });

  it('starts with the README, without its badges, which need the network, its mascot, its tables, and the parts after the usage', () => {
    expect(read('index.html')).toContain('<meta name="description" content="Components for any brand.">');
    expect(read('index.html')).toContain('<strong>Typed:</strong> each wrapper.');
    expect(
      ['Install it.', 'Use it.', 'Run the tests.', 'badge.svg', 'mascot.png', 'clear=', 'Does a.', 'Branch'].map((text) =>
        read('index.html').includes(text),
      ),
    ).toEqual([true, true, false, false, false, false, false, false]);
    expect(titles('index.html')).toEqual(['Install', 'Usage']);
    expect(read('index.html')).toContain('&lt;cf-button&gt;Save&lt;/cf-button&gt;');
  });

  it('gives each setting its type, its default and its attribute in HTML', () => {
    const page = read('modal-dialog.html');
    expect(page).toContain(
      `<tr><th scope="row">${code('closeLabel')}<br>${code('close-label')} in HTML</th><td>${code('string')}</td><td>${code('&quot;Close&quot;')}</td><td>The name of the button.</td></tr>`,
    );
    expect(page).toContain(
      `<tr><th scope="row">${code('icon')}</th><td><a href="icons.html">${code('IconName')}</a></td><td></td><td>The icon.</td></tr>`,
    );
  });

  it('names the content between the tags, an event with no detail, and the types of the component', () => {
    const page = read('modal-dialog.html');
    expect(page).toContain('<th scope="row">The content between the tags</th>');
    expect(page).toContain('<td>Nothing</td><td>After it closes.</td>');
    expect(page).toContain('export type Size = &#39;sm&#39; | &#39;lg&#39;;'.replaceAll('&#39;', "'"));
    expect(page).not.toContain('export type IconName');
  });

  it('links the name of another item to its page, and not the name of the item itself', () => {
    expect([read('modal-dialog.html').includes('href="card.html"'), read('modal-dialog.html').includes('href="modal-dialog.html"')]).toEqual([
      true,
      false,
    ]);
  });

  it('keeps a window closed until the reader opens it, and no text of a sample ends its data', () => {
    const page = read('modal-dialog.html');
    const data = /<script type="application\/json" id="sample-data">(.*?)<\/script>/.exec(page)?.[1] ?? '';
    expect(JSON.parse(data)).toEqual(Array.from({ length: 3 }, () => ({ settings: { closeLabel: '</script>', open: false }, inner: {} })));
    expect([page.includes('Open the sample'), read('card.html').includes('Open the sample')]).toEqual([true, false]);
  });

  it('shows the classes of an item with no component, and only the sections that have content', () => {
    expect(titles('card.html')).toEqual(['Samples', 'Classes']);
    expect(titles('modal-dialog.html')).toEqual([
      'Samples',
      'When to use it',
      'When not to use it',
      'Writing the text',
      'Accessibility',
      'Related',
      'Reference',
      'Tokens',
    ]);
  });

  it('shows a color beside its value in both themes', () => {
    expect([...read('tokens.html').matchAll(/style="background: (#\w+)"/g)].map((match) => match[1])).toEqual(['#111111', '#eeeeee']);
  });
});
