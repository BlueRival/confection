// The whole documentation as pages: the start page from the README, the list of all components, the icons, the tokens, and one page for each item.
import type { Item, LibraryDescription } from '../boundaries/library-description.ts';
import type { MenuEntry, Page } from './frame.ts';
import { categoryName, itemPage, table } from './item-page.ts';
import type { Library, TokenValue } from './item-page.ts';
import { heading, inlineCode, inlineHtml, textHtml } from './text.ts';

export interface Site {
  readonly pages: readonly Page[];
  readonly menu: readonly MenuEntry[];
}

const START = 'Start here';
/** The pages about the whole library, in the order of the menu. */
const GENERAL = { start: 'index.html', components: 'components.html', icons: 'icons.html', tokens: 'tokens.html' } as const;

// The parts of the README that the start page leaves out: the badges, which need the network, the mascot and the line that ends its float, which are for
// npm and GitHub, and the table of the command and functions, whose sections follow it.
const NOT_ON_START_PAGE = [/^\[!\[.*\n/gmu, /^<(?:img|br) .*\n/gmu, /^## Command and functions\n[\s\S]*?(?=^## )/mu];

/**
 * The start page: the README up to its usage and the sections of the functions, without the parts above, and without the versions, the work on
 * Confection itself and the license, which the foot of every page names.
 */
export function startPage(readme: string): Page {
  const offline = NOT_ON_START_PAGE.reduce((text, part) => text.replace(part, ''), readme);
  const [body = ''] = offline.split(/^## Versions and Support$/m);
  const description = (/^# .*\n+(.+)$/m.exec(offline)?.[1] ?? '').replaceAll('**', '');
  return { file: GENERAL.start, title: 'Confection', description, content: textHtml(body) };
}

const byCategory = (items: readonly Item[]): (readonly [string, readonly Item[]])[] =>
  [...new Set(items.map((item) => item.category))].map((category) => [category, items.filter((item) => item.category === category)]);

const headed = (title: string, lead: string): string =>
  `<header class="docs-head">\n${heading(1, title)}\n<div class="docs-lead"><p>${lead}</p></div>\n</header>`;

function componentsPage(items: readonly Item[]): Page {
  const lists = byCategory(items).map(([category, members]) => {
    const entries = members.map((item) => `<li><a href="${item.id}.html">${item.title}</a><p>${inlineHtml(item.description)}</p></li>`);
    return `<section>\n${heading(2, categoryName(category), category)}\n<ul class="docs-list">\n${entries.join('\n')}\n</ul>\n</section>`;
  });
  const lead = `All ${items.length} components and layouts. Each has a page with live samples, the code for each framework, and every setting.`;
  return { file: GENERAL.components, title: 'All components', description: lead, content: [headed('All components', lead), ...lists].join('\n') };
}

function iconsPage(icons: readonly string[], prefix: string): Page {
  const lead = `The ${icons.length} icons. A setting of the type ${inlineCode('IconName')} takes the name of one. In HTML, the class ${inlineCode(`${prefix}-icon-info`)} draws the icon info.`;
  const list = icons.map(
    (name) => `<li><span class="${prefix}-icon ${prefix}-icon--lg ${prefix}-icon-${name}" aria-hidden="true"></span>${inlineCode(name)}</li>`,
  );
  return {
    file: GENERAL.icons,
    title: 'Icons',
    description: `The ${icons.length} icons of the library, with their names.`,
    content: `${headed('Icons', lead)}\n<ul class="docs-icons">\n${list.join('\n')}\n</ul>`,
  };
}

const swatch = (type: string, value: string): string => (type === 'color' ? `<span class="docs-swatch" style="background: ${value}"></span>` : '');

function tokensPage({ tokens }: LibraryDescription): Page {
  const lead = `The ${tokens.length} design tokens, as CSS custom properties. Your config sets their values. These are the values of the default brand.`;
  const groups = [...new Set(tokens.map((token) => token.name.split('.')[0] ?? ''))];
  const tables = groups.map((group) => {
    const rows = tokens
      .filter((token) => token.name.split('.')[0] === group)
      .map(({ property, type, light, dark, description }) => [
        inlineCode(property),
        swatch(type, light.value) + inlineCode(light.value),
        swatch(type, dark.value) + inlineCode(dark.value),
        inlineHtml(description ?? ''),
      ]);
    return `<section>\n${heading(2, categoryName(group), group)}\n${table(categoryName(group), ['Name', 'Light theme', 'Dark theme', 'Use'], rows)}\n</section>`;
  });
  return {
    file: GENERAL.tokens,
    title: 'Tokens',
    description: `The ${tokens.length} design tokens of the library, with their values in both themes.`,
    content: [headed('Tokens', lead), ...tables].join('\n'),
  };
}

/** Every page of the documentation and its menu, from the description of the built library and the README of Confection. */
export function site(library: LibraryDescription, readme: string): Site {
  const { items } = library;
  const addresses = new Map(items.map((item) => [item.id, `${item.id}.html`]));
  const tags = new Map(items.flatMap((item) => item.components.map((component) => [component.tag, `${item.id}.html`])));
  const tokens = new Map<string, TokenValue>(
    library.tokens.map(({ name, property, light, dark }) => [name, { property, light: light.value, dark: dark.value }]),
  );
  const known: Library = {
    components: new Map(items.flatMap((item) => item.components.map((component) => [component.tag, component]))),
    addressOf: (name) => addresses.get(name) ?? tags.get(name) ?? null,
    tokens,
  };
  const general = [startPage(readme), componentsPage(items), iconsPage(library.icons, library.prefix), tokensPage(library)];
  const titles = ['Introduction', ...general.slice(1).map((page) => page.title)];
  return {
    pages: [...general, ...items.map((item) => itemPage(item, known))],
    menu: [
      ...general.map((page, index) => ({ title: titles[index] ?? page.title, file: page.file, category: START, anchor: '' })),
      ...items.map((item) => ({ title: item.title, file: `${item.id}.html`, category: categoryName(item.category), anchor: item.category })),
    ],
  };
}
