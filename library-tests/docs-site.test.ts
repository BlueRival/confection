// The documentation site of the built library, as a reader uses it. The site is read from its folder, with no server.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { writeSite } from '../builder/docs-site/write-site.ts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';
import { launch, ENGINE_NAMES } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const ORIGIN = 'https://docs.test';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};
let site: string;

beforeAll(async () => {
  site = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'docs-site-')));
  await writeSite({ dist: path.join(ROOT, 'dist'), readme: path.join(ROOT, 'README.md'), out: site });
});
afterAll(() => removeWhole(site));

// The samples have links of their own, to addresses that are made up.
const outside = (html: string): string => html.replaceAll(/<div class="docs-room">.*?<cf-tabs class="docs-code"/gs, '');

it('has no link to a page or a heading that is not there', () => {
  const pages = new Map(
    fs
      .readdirSync(site)
      .filter((file) => file.endsWith('.html'))
      .map((file) => [file, fs.readFileSync(path.join(site, file), 'utf8')]),
  );
  const dead = [...pages].flatMap(([page, html]) =>
    [...outside(html).matchAll(/ href="([^":]*)"/g)]
      .map(([, link = '']) => link.split('#'))
      .filter(
        ([file = '', id]) => !file.endsWith('.css') && (id === undefined ? !pages.has(file) : !pages.get(file || page)?.includes(` id="${id}"`)),
      )
      .map((link) => `${page}: ${link.join('#')}`),
  );
  expect(dead).toEqual([]);
});

// The engines do not wait for each other, so each test has an `expect` of its own.
const shown = (page: Page): Promise<string[]> => page.locator('.docs-code').getByRole('tab', { selected: true }).allInnerTexts();

describe.concurrent.each(ENGINE_NAMES)('a reader in %s', (engine) => {
  let browser: Browser;
  let context: BrowserContext;
  const faults: string[] = [];

  beforeAll(async () => {
    browser = await launch(engine);
    context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    await context.route(`${ORIGIN}/**`, (route) => {
      const file = path.join(site, new URL(route.request().url()).pathname);
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
    context.on('console', (message) => {
      if (['error', 'warning'].includes(message.type())) {
        faults.push(message.text());
      }
    });
    context.on('weberror', (error) => faults.push(error.error().message));
  });
  afterAll(() => browser.close());

  const open = async (file: string): Promise<Page> => {
    const page = await context.newPage();
    await page.goto(`${ORIGIN}/${file}`);
    await page.locator('html[data-ready]').waitFor();
    return page;
  };

  it('sees the samples with their settings, with the page marked in the menu', async ({ expect: engineExpect }) => {
    const page = await open('data-table.html');
    const current = page.getByRole('navigation', { name: 'Documentation' }).locator('[aria-current="page"]');
    engineExpect([await current.innerText(), (await page.locator('.docs-room').first().locator('tbody tr').count()) > 1]).toEqual([
      'Data table',
      true,
    ]);
    engineExpect(faults).toEqual([]);
  });

  it('starts at the top of a page whose samples take the focus', async ({ expect: engineExpect }) => {
    const page = await open('error-summary.html');
    engineExpect(await page.evaluate(() => [scrollY, document.activeElement?.localName])).toEqual([0, 'body']);
  });

  it('chooses a framework once, for every sample and every page', async ({ expect: engineExpect }) => {
    const first = await open('button.html');
    await first.locator('.docs-code').first().getByRole('tab', { name: 'Vue' }).click();
    await engineExpect.poll(() => shown(first)).toEqual(['Vue', 'Vue', 'Vue']);
    const second = await open('badge.html');
    await engineExpect.poll(() => shown(second)).toEqual(['Vue', 'Vue', 'Vue']);
    engineExpect(faults).toEqual([]);
  });

  it('opens a window with a button, and a link of a sample goes nowhere', async ({ expect: engineExpect }) => {
    const page = await open('modal-dialog.html');
    engineExpect(await page.getByRole('dialog').count()).toBe(0);
    await page.getByRole('button', { name: 'Open the sample' }).first().click();
    await page.getByRole('dialog').waitFor();
    const links = await open('link.html');
    await links.locator('.docs-room a').first().click();
    engineExpect([links.url(), faults]).toEqual([`${ORIGIN}/link.html`, []]);
  });

  it('starts at the heading that the address names, with room for an open list above the code', async ({ expect: engineExpect }) => {
    const page = await open('combobox.html#when-to-use-it');
    const heading = await page.locator('#when-to-use-it').boundingBox();
    engineExpect([await page.evaluate(() => scrollY > 0), heading !== null && heading.y >= 0 && heading.y < 800]).toEqual([true, true]);
    // The first sample is closed, and the other two show their list.
    const lists = await page.locator('.docs-room').evaluateAll((rooms) =>
      rooms.map((room) => {
        const list = room.querySelector('cf-combobox')?.shadowRoot?.querySelector('[role="listbox"]')?.getBoundingClientRect();
        if (list === undefined || list.height === 0) {
          return 'closed';
        }
        return list.bottom <= room.getBoundingClientRect().bottom + 1 ? 'has room' : 'covers the code';
      }),
    );
    engineExpect(lists).toEqual(['closed', 'has room', 'has room']);
  });

  it('finds a page with the search', async ({ expect: engineExpect }) => {
    const page = await open('button.html');
    await page.getByRole('combobox', { name: 'Search the documentation' }).fill('data tab');
    await page.getByRole('option', { name: 'Data table', exact: true }).click();
    await page.waitForURL(`${ORIGIN}/data-table.html`);
    engineExpect(faults).toEqual([]);
  });
});
