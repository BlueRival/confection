// The browser of the built library: Storybook, set up as the README says, shows every item, and a person can change a sample, its theme and its HTML.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const ORIGIN = 'https://storybook.test';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const library = libraryDescriptionSchema.parse(JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'library.json'), 'utf8')));
const indexSchema = z.object({ entries: z.record(z.string(), z.object({ id: z.string(), type: z.string(), title: z.string() })) });

let folder: string;
let browser: Browser;
let entries: readonly { readonly id: string; readonly type: string; readonly title: string }[];

beforeAll(async () => {
  folder = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'storybook-')));
  const command = path.join(ROOT, 'node_modules', '.bin', 'storybook');
  const built = promisify(execFile)(command, ['build', '--config-dir', 'library-tests/storybook', '--output-dir', folder, '--quiet'], { cwd: ROOT });
  [browser] = await Promise.all([launch('chromium'), built]);
  entries = Object.values(indexSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'index.json'), 'utf8'))).entries);
});

afterAll(async () => {
  await browser.close();
  removeWhole(folder);
});

// An empty page that gets its files from the built browser, and what goes wrong in it.
async function newPage(id: string): Promise<{ readonly page: Page; readonly faults: string[] }> {
  const page = await browser.newPage();
  const faults: string[] = [];
  page.on('pageerror', ({ message }) => faults.push(`${id}: ${message}`));
  page.on('console', (message) => message.type() === 'error' && faults.push(`${id}: ${message.text()}`));
  await page.route('**/*', (route) => {
    const { origin, pathname } = new URL(route.request().url());
    const file = path.join(folder, pathname);
    if (origin !== ORIGIN || !fs.existsSync(file)) {
      faults.push(`${id}: asked for ${route.request().url()}`);
      return route.abort();
    }
    return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
  });
  return { page, faults };
}

// A page with one story, and what goes wrong in it.
async function open(id: string, more = '', view: 'story' | 'docs' = 'story'): Promise<{ readonly page: Page; readonly faults: string[] }> {
  const { page, faults } = await newPage(id);
  await page.goto(`${ORIGIN}/iframe.html?id=${id}&viewMode=${view}${more}`);
  await page
    .locator(`body.sb-show-main #storybook-${view === 'docs' ? 'docs' : 'root'} > *`)
    .first()
    .waitFor({ state: 'attached' });
  return { page, faults };
}

// Changes the story of an open page as the menu does, without loading the page again. Gives what came of it: 'storyRendered' when it is drawn.
const change = (page: Page, id: string): Promise<string> =>
  page.evaluate(async (storyId) => {
    const channel: { once: (name: string, heard: () => void) => void; emit: (name: string, value: object) => void } = Reflect.get(
      globalThis,
      '__STORYBOOK_ADDONS_CHANNEL__',
    );
    const ends = ['storyRendered', 'storyMissing', 'storyErrored', 'storyThrewException'];
    const end = Promise.race(ends.map((name) => new Promise<string>((resolve) => channel.once(name, () => resolve(name)))));
    channel.emit('setCurrentStory', { storyId, viewMode: 'story' });
    return end;
  }, id);

const BUTTON = 'components-actions-button--sample-1';

// The color of the page of a story in one theme.
const colorIn = async (theme: string): Promise<string> => {
  const { page } = await open(BUTTON, `&globals=theme:${theme}`);
  const color = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.close();
  return color;
};

// The colors of the page of a component in one theme: the page itself, a heading of the guidance, and the table of settings.
const pageColorsIn = async (theme: string): Promise<readonly string[]> => {
  const { page } = await open('components-actions-button--docs', `&globals=theme:${theme}`, 'docs');
  await page.getByRole('heading', { name: 'When to use' }).waitFor();
  const colors = await page.evaluate(() =>
    [
      ['.sbdocs-wrapper', 'backgroundColor'],
      ['.sbdocs-h2', 'color'],
      ['.docblock-argstable tbody td', 'backgroundColor'],
    ].map(([part = '', name = '']) => String(Reflect.get(getComputedStyle(document.querySelector(part) ?? document.body), name))),
  );
  await page.close();
  return colors;
};

// One computed style of a part of a page.
const styleOf = (page: Page, part: string, style: string, pseudo?: string): Promise<string> =>
  page
    .locator(part)
    .first()
    .evaluate((one, [name, before]) => getComputedStyle(one, before).getPropertyValue(name), [style, pseudo] as const);

// A value of a token as the browser writes it.
const asDrawn = (page: Page, style: string, value: string): Promise<string> =>
  page.evaluate(
    ([name = '', text = '']) => {
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.setProperty(name, text);
      const drawn = getComputedStyle(probe).getPropertyValue(name);
      probe.remove();
      return drawn;
    },
    [style, value],
  );

const CHOSEN = '.sidebar-container [data-selected="true"]';
// The parts of the menu, each with a style and the token that gives its value.
const MENU = [
  ['body', 'color', 'color.text.primary'],
  ['body', 'background-color', 'color.background.surface-subtle'],
  ['.sidebar-container', 'font-family', 'font.family.text'],
  [CHOSEN, 'color', 'color.control.on-selected'],
  [CHOSEN, 'background-color', 'color.control.selected', '::before'],
  [CHOSEN, 'border-top-left-radius', 'radius.control', '::before'],
  ['.sidebar-container .sidebar-item:not([data-selected]) svg[type]', 'color', 'color.text.link'],
] as const;

describe('the browser of the library', () => {
  it('has a page of documentation and every sample of every item, and the tokens', () => {
    const titles = new Set(entries.filter(({ type }) => type === 'docs').map(({ title }) => title.split('/').at(-1)?.split(': ')[0]));
    expect(library.items.filter(({ title }) => !titles.has(title))).toEqual([]);
    const stories = entries.filter(({ type, title }) => type === 'story' && title.startsWith('Components/') && !title.endsWith('/All charts'));
    expect(stories).toHaveLength(library.items.flatMap(({ samples }) => samples).length);
    expect(entries.filter(({ title }) => title.startsWith('Tokens/'))).toHaveLength(10);
  });

  it('has every example in the menu under its group', () => {
    const pages = entries.filter(({ type, title }) => type === 'docs' && title.startsWith('Examples/')).map(({ title }) => title);
    expect(pages.toSorted()).toEqual(library.examples.map(({ group, title }) => `Examples/${group}/${title}`).toSorted());
  });

  it('has a page of what all charts share, which names every chart and draws the chosen one with the chosen settings', async () => {
    const { page, faults } = await open('components-data-visualization-all-charts--all-charts');
    const named = await page.locator('.browser-table a').allInnerTexts();
    const charts = library.items.flatMap(({ components }) => components.filter(({ events }) => events.some(({ name }) => name === 'cf-point-focus')));
    expect(charts.map(({ tag }) => tag).filter((tag) => !named.includes(tag))).toEqual([]);
    const [form, palette] = [page.locator('.browser-choices select').first(), page.getByLabel('Palette')];
    await form.selectOption('Lines');
    await palette.selectOption({ index: 2 });
    const chosen = await palette.inputValue();
    expect(await page.locator('.browser-choices + div cf-chart').evaluate((chart) => Reflect.get(chart, 'palette'))).toBe(chosen);
    await page.getByLabel('Reference line').check();
    await page.getByLabel('Table of the data').uncheck();
    await page.locator('cf-chart').getByText('Goal').first().waitFor();
    expect(await page.locator('cf-chart [part="table"]').count()).toBe(0);
    expect(faults).toEqual([]);
    await page.close();
  });

  it('serves the maps of the samples, so a country of the world map opens', async () => {
    const { page, faults } = await open('components-data-visualization-region-map--sample-1');
    const map = page.locator('cf-region-map');
    await map.evaluate((element) => Reflect.set(element, 'place', 'FR'));
    await map.locator('.cf-region-map__name', { hasText: 'France' }).waitFor();
    expect(await map.locator('[part="region"]').count()).toBeGreaterThan(10);
    expect(faults).toEqual([]);
    await page.close();
  });

  it('has a page of the events, whose sample shows what the page around it hears, and whose names lead to the components', async () => {
    const { page, faults } = await open('events--events');
    await page.getByLabel('Name', { exact: true }).fill('Dana');
    await page.locator('#storybook-root cf-button').click();
    const heard = page.locator('.browser-table', { hasText: 'event.source' }).last();
    await expect.poll(() => heard.innerText()).toMatch(/cf-click\s+cf-button\s+cf-button/);
    expect(await heard.innerText()).toContain('{"value":"Dana"}');
    const known = new Set(entries.map(({ id }) => id));
    const pages = await page.locator('a[href^="./?path="]').evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    expect(pages.length).toBeGreaterThan(0);
    expect(pages.filter((address) => !known.has(address.replace(/^.*\//, '')))).toEqual([]);
    expect(faults).toEqual([]);
    await page.close();
  });

  it('has a component for every tag that an example uses', () => {
    const tags = new Set(library.items.flatMap(({ components }) => components.map(({ tag }) => tag)));
    const used = library.examples.flatMap(({ title, samples }) => samples.flatMap(({ tag }) => (tag === undefined ? [] : [{ title, tag }])));
    expect(used.length).toBeGreaterThan(10);
    expect(used.filter(({ tag }) => !tags.has(tag))).toEqual([]);
  });

  it('draws the first page, every page of tokens, every example, and an item of each category with no fault', async () => {
    const places = new Map(
      entries.filter(({ type }) => type === 'story').map(({ id, title }) => [title.startsWith('Components/') ? title.split('/')[1] : title, id]),
    );
    const waiting = [...places.values()];
    const found: string[] = [];
    const work = async (): Promise<void> => {
      const { page, faults } = await open(BUTTON);
      for (let id = waiting.pop(); id !== undefined; id = waiting.pop()) {
        const end = await change(page, id);
        const isEmpty = await page
          .locator('#storybook-root > *')
          .first()
          .evaluate((one) => one.localName === 'div' && one.innerHTML === '');
        const isDrawn = end === 'storyRendered' && new URL(page.url()).searchParams.get('id') === id;
        found.push(...faults.splice(0).map((fault) => `${id}, ${fault}`), ...(isEmpty || !isDrawn ? [`${id}: an empty sample, ${end}`] : []));
      }
      await page.close();
    };
    await Promise.all([work(), work(), work(), work()]);
    expect(places.size).toBeGreaterThan(30);
    expect(found).toEqual([]);
  });

  it('has the sample and its controls on the page of a component before the guidance', async () => {
    const { page, faults } = await open('components-actions-button--docs', '', 'docs');
    const guidance = page.getByRole('heading', { name: 'When to use' });
    await guidance.waitFor();
    expect(await page.locator('h1.sbdocs-title').textContent()).toBe('Button');
    const top = async (part: string): Promise<number> => (await page.locator(part).first().boundingBox())?.y ?? Number.NaN;
    const [sample, controls, text] = [
      await top(`.docs-story ${library.prefix}-button`),
      await top('.docblock-argstable'),
      (await guidance.boundingBox())?.y,
    ];
    expect([sample, controls, text]).toEqual([sample, controls, text].toSorted((a, b) => (a ?? 0) - (b ?? 0)));
    expect(faults).toEqual([]);
    await page.close();
  });

  it('shows each icon', async () => {
    const { page } = await open('tokens-icons--all');
    const sizes = await page.locator('figure > span').evaluateAll((all) => all.map((one) => one.clientWidth * one.clientHeight));
    expect(sizes).toHaveLength(library.icons.length);
    expect(sizes.filter((size) => size === 0)).toEqual([]);
    await page.close();
  });

  it('draws a sample again with what a person changed', async () => {
    const { page, faults } = await open(BUTTON, '&args=variant:secondary;disabled:!true;innerHTML:Changed');
    const button = page.locator(`#storybook-root > ${library.prefix}-button`);
    await expect.poll(() => button.textContent()).toContain('Changed');
    expect(await button.evaluate((one) => ['variant', 'disabled'].map((name) => Reflect.get(one, name)))).toEqual(['secondary', true]);
    expect(faults).toEqual([]);
    await page.close();
  });

  it('has a light and a dark theme', async () => {
    expect(await colorIn('light')).toBe('rgb(255, 255, 255)');
    expect(await colorIn('dark')).not.toBe('rgb(255, 255, 255)');
  });

  it('has the page of a component in the chosen theme, text and settings too', async () => {
    const [light, dark] = await Promise.all([pageColorsIn('light'), pageColorsIn('dark')]);
    expect(light[0]).toBe('rgb(255, 255, 255)');
    expect(dark.filter((color, index) => color === light[index])).toEqual([]);
  });
});

// The first window on the page of a component: its size, and the size of the sample or the frame in it.
async function windowOf(page: Page, inside: string) {
  const [frame, sample] = [page.locator('[data-window]').first(), page.locator(`[data-window] ${inside}`).first()];
  await sample.waitFor();
  const [outer, inner] = await Promise.all([frame, sample].map((part) => part.evaluate((one) => [one.clientWidth, one.clientHeight])));
  return { width: outer?.[0] ?? 0, height: outer?.[1] ?? 0, inner: { width: inner?.[0] ?? 0, height: inner?.[1] ?? 0 } };
}

describe('the window of a sample', () => {
  it.each([
    ['in the page', 'components-actions-button--docs', '.sb-story'],
    ['in a frame', 'components-overlays-confirmation-dialog--docs', 'iframe'],
  ])('follows its edge under the pointer, and goes back: %s', async (_, id, inside) => {
    const { page, faults } = await open(id, '', 'docs');
    const before = await windowOf(page, inside);
    const handle = page.locator('.browser-edge-both').first();
    await handle.evaluate((one) => one.scrollIntoView({ block: 'center' }));
    const corner = await handle.boundingBox();
    const [x, y] = [(corner?.x ?? 0) + 4, (corner?.y ?? 0) + 4];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 304, y + 146, { steps: 3 });
    const during = await windowOf(page, inside);
    await page.mouse.up();
    expect([during.width, during.height]).toEqual([before.width - 304, before.height + 146]);
    expect(during.inner.width).toBeLessThan(before.inner.width - 250);
    expect(inside === 'iframe' ? during.inner.height - before.inner.height : 101).toBeGreaterThan(100);
    await page.getByRole('button', { name: 'Reset size' }).first().click();
    // Storybook measures a frame again a moment later.
    await expect.poll(() => windowOf(page, inside)).toEqual(before);
    expect(faults).toEqual([]);
    await page.close();
  });

  it('has the same space at both ends of its toolbar, before the edge that a person drags', async () => {
    const { page } = await open('components-actions-button--docs', '', 'docs');
    const boxOf = async (part: string): Promise<{ readonly left: number; readonly right: number }> => {
      const { x = 0, width = 0 } = (await page.locator(part).first().boundingBox()) ?? {};
      return { left: x, right: x + width };
    };
    await page.locator('.browser-edge-width').first().waitFor();
    const [frame, first, last, edge] = await Promise.all(
      ['.sbdocs-preview', '[role=toolbar] button', '[role=toolbar] a', '.browser-edge-width'].map(boxOf),
    );
    const before = (first?.left ?? 0) - (frame?.left ?? 0);
    expect(before).toBeGreaterThan(5);
    expect(Math.abs((edge?.left ?? 0) - (last?.right ?? 0) - before)).toBeLessThanOrEqual(2);
    await page.close();
  });

  it('follows the arrow keys, and says its size', async () => {
    const { page } = await open('components-actions-button--docs', '', 'docs');
    const [width, height] = ['Width', 'Height'].map((side) => page.getByRole('separator', { name: `${side} of the example` }).first());
    const now = async (): Promise<readonly number[]> =>
      Promise.all([width, height].map(async (one) => Number(await one?.getAttribute('aria-valuenow'))));
    await expect.poll(async () => (await now())[0]).toBeGreaterThan(0);
    const [wide = 0, high = 0] = await now();
    await width?.press('Shift+ArrowLeft');
    await height?.press('ArrowDown');
    await expect.poll(now).toEqual([wide - 100, high + 10]);
    await page.close();
  });
});

// The code of the first sample on a page, after a person opened it.
async function openCode(page: Page): Promise<() => Promise<string>> {
  await page.getByText('Show code').first().click();
  const code = page.locator('.browser-bar ~ div pre').first();
  await code.waitFor();
  return () => code.innerText();
}

describe('the code of a sample', () => {
  it('has a line for each element, and follows a setting and the HTML that a person changes', async () => {
    const { page, faults } = await open('components-actions-button-group--docs', '', 'docs');
    const code = await openCode(page);
    const [first = '', second = ''] = (await code()).split('\n');
    expect([first, second]).toEqual([
      expect.stringMatching(/^<cf-button-group label="[^"]+">$/u),
      expect.stringMatching(/^ {2}<cf-button .*<\/cf-button>$/u),
    ]);
    await page.getByLabel('disabled', { exact: true }).first().click({ force: true });
    await expect.poll(async () => (await code()).split('\n').slice(0, 2)).toEqual([first.replace(' ', ' disabled '), second]);
    await page.locator('textarea[id$="-innerHTML"]').first().fill('<cf-button>One</cf-button><cf-button>Two</cf-button>');
    await expect
      .poll(async () => (await code()).split('\n').slice(1))
      .toEqual(['  <cf-button>One</cf-button>', '  <cf-button>Two</cf-button>', '</cf-button-group>']);
    expect(faults).toEqual([]);
    await page.close();
  });

  it.each(['light', 'dark'])('stands under the sample, behind a line and the size of the window: %s', async (theme) => {
    const { page } = await open('components-text-styles-caption-text--docs', `&globals=theme:${theme}`, 'docs');
    await openCode(page);
    const [sample, bar, panel] = await Promise.all(
      ['.docs-story', '.browser-bar', '.browser-bar ~ div'].map((part) => page.locator(`[data-window] ${part}`).first().boundingBox()),
    );
    expect(bar?.y).toBeGreaterThanOrEqual((sample?.y ?? 0) + (sample?.height ?? 0));
    expect(panel?.y).toBeGreaterThanOrEqual((bar?.y ?? 0) + (bar?.height ?? 0));
    const token = library.tokens.find(({ name }) => name === 'color.border.strong')?.[theme === 'dark' ? 'dark' : 'light'].value ?? '';
    expect(await styleOf(page, '.browser-bar ~ div', 'border-top-color')).toBe(await asDrawn(page, 'color', token));
    expect(await styleOf(page, '.browser-bar ~ div', 'border-top-width')).toBe('2px');
    for (const [mark, name] of [
      ['tag:not(.punctuation)', 'tag'],
      ['punctuation', 'punctuation'],
      ['attr-name', 'attribute'],
    ]) {
      const wanted = await asDrawn(page, 'color', `var(--cf-code-block-syntax-${name})`);
      expect(await styleOf(page, `.browser-bar ~ div pre .token.${mark}`, 'color'), name).toBe(wanted);
    }
    await page.close();
  });
});

describe('the menu of the browser', () => {
  it.each(['light', 'dark'] as const)('has the colors and the font of the library: %s', async (theme) => {
    const { page } = await newPage(BUTTON);
    await page.goto(`${ORIGIN}/index.html?path=/story/${BUTTON}&globals=theme:${theme}`);
    await page.locator(CHOSEN).waitFor();
    for (const [part, style, name, pseudo] of MENU) {
      const token = library.tokens.find((one) => one.name === name)?.[theme].value ?? '';
      const wanted = await asDrawn(page, style, token);
      await expect.poll(() => styleOf(page, part, style, pseudo), { message: `${part} ${style}` }).toBe(wanted);
    }
    await page.close();
  });

  it.each(['cf-timeline-event', 'cf-tabs-panel'])('finds a component by a tag: %s', async (tag) => {
    const { page } = await newPage(BUTTON);
    await page.goto(`${ORIGIN}/index.html?path=/story/${BUTTON}`);
    await page.locator(CHOSEN).waitFor();
    await page.locator('#storybook-explorer-searchfield').fill(tag);
    const found = page.locator('#storybook-explorer-menu [data-id]').first();
    await found.waitFor({ timeout: 5000 });
    expect(await found.textContent()).toContain(tag);
    await page.close();
  });

  it('shows a component in the menu by its title alone', async () => {
    const { page } = await newPage(BUTTON);
    await page.goto(`${ORIGIN}/index.html?path=/story/${BUTTON}`);
    await page.locator(CHOSEN).waitFor();
    expect(await page.locator('.sidebar-container [data-item-id="components-actions-button-cf-button"]').first().textContent()).toBe('Button');
    await page.close();
  });

  it('has the icon of the library in the tab', () => {
    expect(fs.readFileSync(path.join(folder, 'favicon.svg'), 'utf8')).toBe(
      fs.readFileSync(path.join(ROOT, 'dist', 'storybook', 'favicon.svg'), 'utf8'),
    );
  });
});

describe('the links in a sample', () => {
  it.each(['content-visually-hidden-text', 'content-link-list', 'navigation-breadcrumb', 'actions-link'])('keep the page: %s', async (item) => {
    const { page, faults } = await open(`components-${item}--docs`, '', 'docs');
    const url = page.url();
    // A locator finds the links in the components too.
    const count = await page.locator('.docs-story a[href]').evaluateAll((links) => {
      links.forEach((link) => link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true })));
      return links.length;
    });
    expect(count).toBeGreaterThan(0);
    await page.waitForTimeout(200);
    expect(page.url()).toBe(url);
    expect(faults).toEqual([]);
    await page.close();
  });
});

describe('the links to other items', () => {
  it('each lead to a page that exists', () => {
    const stories = path.join(ROOT, 'dist', 'storybook', 'stories');
    const files = fs.readdirSync(stories, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.stories.js'));
    const linksOf = (file: string): string[] =>
      fs.readFileSync(path.join(stories, file), 'utf8').match(/(?<=\]\(\?path=\/(?:docs|story)\/)[^)]+/g) ?? [];
    const links = files.flatMap(linksOf);
    const ids = new Set(entries.map(({ id }) => id));
    // Every component has related items, so its page has links.
    const items = files.filter((file) => file.startsWith('components') && !file.endsWith('all-charts.stories.js'));
    expect(items.filter((file) => linksOf(file).length === 0)).toEqual([]);
    // Proof that the pages were found. The number falls as specific components become examples.
    expect(items.length).toBeGreaterThan(100);
    expect(links.filter((id) => !ids.has(id))).toEqual([]);
  });

  // The guidance and the table of the settings are drawn by two parts of Storybook, and only the first one follows a link by itself.
  it.each([
    ['the guidance', 'li', 'components-feedback-skeleton--docs', 'components-feedback-empty-state--docs', 'Empty state'],
    ['the settings', '.docblock-argstable', 'components-data-display-metric-strip--docs', 'components-data-display-stat-block--docs', 'Stat block'],
  ])('open in the browser with its menu, from %s', async (_, part, from, to, heading) => {
    const { page, faults } = await newPage(from);
    await page.goto(`${ORIGIN}/index.html?path=/docs/${from}`);
    const shown = page.frameLocator('#storybook-preview-iframe');
    await shown.locator(`${part} a[href="?path=/docs/${to}"]`).first().click();
    await shown.locator('#storybook-docs h1', { hasText: heading }).waitFor();
    expect(new URL(page.url()).searchParams.get('path')).toBe(`/docs/${to}`);
    expect(faults).toEqual([]);
    await page.close();
  });
});

describe('a page whose samples are in frames', () => {
  it('is dark with its samples from the start, and follows the switch', async () => {
    const { page } = await newPage('framed');
    await page.goto(`${ORIGIN}/index.html?path=/docs/components-overlays-confirmation-dialog--docs&globals=theme:dark`);
    const docs = page.frameLocator('#storybook-preview-iframe');
    const themes = async (): Promise<readonly (string | null)[]> =>
      Promise.all(
        [docs.locator('html'), docs.frameLocator('.docs-story iframe').first().locator('html')].map((one) => one.getAttribute('data-theme')),
      );
    await expect.poll(themes, { timeout: 15_000 }).toEqual(['dark', 'dark']);
    const color = await docs.locator('.sbdocs-wrapper').evaluate((one) => getComputedStyle(one).backgroundColor);
    await page.getByRole('button', { name: /theme/iu }).click();
    await page.getByRole('option', { name: 'Light' }).click();
    await expect.poll(themes).toEqual(['light', 'light']);
    expect(await docs.locator('.sbdocs-wrapper').evaluate((one) => getComputedStyle(one).backgroundColor)).not.toBe(color);
    await page.close();
  });
});

describe('an example with parts that open', () => {
  it('opens its menu', async () => {
    const { page, faults } = await open('examples-navigation-user-menu--sample-1');
    await page.locator('cf-dropdown-menu').click();
    await page.getByRole('menuitem', { name: 'Sign out' }).waitFor();
    expect(faults).toEqual([]);
    await page.close();
  });

  it('draws the menu of settings', async () => {
    const { page } = await open('examples-navigation-settings-menu--sample-1');
    await page.getByRole('button', { name: 'View settings' }).click();
    await page.getByRole('menuitemcheckbox', { name: 'Compact rows' }).waitFor();
    await page.close();
  });

  it('opens its dialog each time, and closes it when the form is sent', async () => {
    const { page, faults } = await open('examples-pages-create-a-record--sample-1');
    const [add, content, dialog] = [page.locator('#create-record-open'), page.locator('#create-record-dialog'), page.getByRole('dialog')];
    await add.click();
    await dialog.waitFor();
    await content.getByRole('button', { name: 'Cancel' }).click();
    await dialog.waitFor({ state: 'hidden' });
    await add.click();
    await dialog.waitFor();
    await content.getByRole('textbox', { name: 'Alert name' }).fill('spend-75');
    await content.getByRole('textbox', { name: 'Threshold' }).fill('75');
    await content.getByRole('button', { name: 'Create budget alert' }).click();
    await content.getByRole('link', { name: 'Who gets the email?' }).waitFor();
    await content.locator('cf-select').evaluate((one) => Reflect.set(one, 'value', 'owners'));
    await content.getByRole('button', { name: 'Create budget alert' }).click();
    await dialog.waitFor({ state: 'hidden' });
    expect(faults).toEqual([]);
    await page.close();
  });
});
