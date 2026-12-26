// The browser of the built library: Storybook, set up as the README says, shows every item, and a person can change a sample, its theme and its HTML.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { chromium } from 'playwright';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { removeWhole } from '../builder/pipeline/remove-tree.ts';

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
  [browser] = await Promise.all([chromium.launch(), built]);
  entries = Object.values(indexSchema.parse(JSON.parse(fs.readFileSync(path.join(folder, 'index.json'), 'utf8'))).entries);
});

afterAll(async () => {
  await browser.close();
  removeWhole(folder);
});

// A page with one story, and what goes wrong in it.
async function open(id: string, more = '', view: 'story' | 'docs' = 'story'): Promise<{ readonly page: Page; readonly faults: string[] }> {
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
  await page.goto(`${ORIGIN}/iframe.html?id=${id}&viewMode=${view}${more}`);
  await page
    .locator(`body.sb-show-main #storybook-${view === 'docs' ? 'docs' : 'root'} > *`)
    .first()
    .waitFor({ state: 'attached' });
  return { page, faults };
}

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

describe('the browser of the library', () => {
  it('has a page of documentation and every sample of every item, and the tokens', () => {
    const titles = new Set(entries.filter(({ type }) => type === 'docs').map(({ title }) => title.split('/').at(-1)));
    expect(library.items.filter(({ title }) => !titles.has(title))).toEqual([]);
    const stories = entries.filter(({ type, title }) => type === 'story' && title.startsWith('Components/'));
    expect(stories).toHaveLength(library.items.flatMap(({ samples }) => samples).length);
    expect(entries.filter(({ title }) => title.startsWith('Tokens/'))).toHaveLength(10);
  });

  it('draws the first page, every page of tokens, and an item of each category with no fault', async () => {
    const places = new Map(
      entries.filter(({ type }) => type === 'story').map(({ id, title }) => [title.startsWith('Components/') ? title.split('/')[1] : title, id]),
    );
    const waiting = [...places.values()];
    const found: string[] = [];
    const work = async (): Promise<void> => {
      for (let id = waiting.pop(); id !== undefined; id = waiting.pop()) {
        const { page, faults } = await open(id);
        found.push(...faults);
        await page.close();
      }
    };
    await Promise.all([work(), work(), work(), work()]);
    expect(places.size).toBeGreaterThan(30);
    expect(found).toEqual([]);
  });

  it('has the sample and its controls on the page of a component before the guidance', async () => {
    const { page, faults } = await open('components-actions-button--docs', '', 'docs');
    const guidance = page.getByRole('heading', { name: 'When to use' });
    await guidance.waitFor();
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
