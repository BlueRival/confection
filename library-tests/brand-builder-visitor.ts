// A visitor of the brand builder of the website, for its tests: the page around it, its parts, and what a visitor does with it.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Locator, Page } from 'playwright';
import { expect } from 'vitest';
import { contrast } from '../builder/lib/engines/color.ts';
import { launch } from './engines.ts';
import type { Engine } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
export const PAGES = path.join(ROOT, 'site', 'pages');
export const ORIGIN = 'https://demo.test';
const ADDRESS = '/oss/confection/brand-builder/_assets/builder';
/** A page of the same website without the builder, where what the builder keeps can be cleared. */
const EMPTY = 'empty';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};
// The page of the website around the builder: its frame, and the address with the theme. The page at /phone has the width of a phone.
const around = (width: number): string =>
  `<!doctype html><style>iframe{width:${width}px;height:850px;border:0}</style><iframe src="${ADDRESS}"></iframe>`;
const WIDTHS: Readonly<Record<string, number>> = { '/': 1300, '/phone': 390 };
/** The least contrast of text in the tool itself, WCAG 2.2 AA. */
const FOR_TEXT = 4.5;
// The website serves a page without .html at its end.
function fileOf(pathname: string): string {
  const [, page = '', file = ''] = /^\/oss\/confection\/([a-z-]+)\/_assets\/(.*)$/u.exec(pathname) ?? [];
  const found = path.join(PAGES, page, 'public', file);
  return path.extname(found) === '' ? `${found}.html` : found;
}

const hexOf = (color: string): string =>
  `#${(color.match(/\d+/gu) ?? [])
    .slice(0, 3)
    .map((part) => Number(part).toString(16).padStart(2, '0'))
    .join('')}`;

/** The color of a text and the first background behind it, as the browser draws them. */
const colorsOf = (text: Locator): Promise<readonly string[]> =>
  text.evaluate((element) => {
    const behind: string[] = [];
    for (let at: Element | null = element; at !== null; at = at.parentElement) {
      behind.push(getComputedStyle(at).backgroundColor);
    }
    return [getComputedStyle(element).color, behind.find((color) => !color.endsWith(', 0)') && color !== 'transparent') ?? 'rgb(255, 255, 255)'];
  });

/** Opens a browser with the page around the builder, and gives its parts and what a visitor does there. */
export async function newVisitor(engine: Engine) {
  const browser: Browser = await launch(engine);
  const page: Page = await browser.newPage({ viewport: { width: 1350, height: 900 } });
  const builder = page.frameLocator('iframe');
  const samples = builder.frameLocator('#samples');
  const faults: string[] = [];
  const step = (id: string): Locator => builder.locator(`#step-${id}`);
  const light = (): Locator => builder.getByRole('region', { name: 'Light pages' });
  /** The color that a button of the samples is filled with. */
  const shadeOf = (name: string): Promise<string> =>
    samples.getByRole('button', { name, exact: true }).evaluate((one) => {
      const { backgroundImage, backgroundColor } = getComputedStyle(one);
      return /rgb\([^)]*\)/u.exec(backgroundImage)?.[0] ?? backgroundColor;
    });
  /** Opens the builder as a visitor who comes for the first time: with nothing kept from the test before. */
  const openNew = async (): Promise<void> => {
    await page.goto(`${ORIGIN}/${EMPTY}`);
    await page.evaluate(() => sessionStorage.clear());
    await page.goto(`${ORIGIN}/`);
    await expect.poll(codes).toEqual(['#2557D6']);
  };
  /** A row of the colors of the visitor, and the color codes of all rows in their order. */
  const row = (index: number): Locator => builder.locator('.builder__color').nth(index);
  const codes = (): Promise<readonly string[]> => builder.locator('.builder__color-code').allTextContents();
  /** Adds a color and waits for its row: a second click while the page still draws the first can miss the button. */
  const addColor = async (): Promise<void> => {
    const before = (await codes()).length;
    await builder.getByRole('button', { name: 'Add a color' }).click();
    await expect.poll(async () => (await codes()).length).toBe(before + 1);
  };
  /** How many colors carry the mark of a color that the visitor changed. */
  const marks = (): Promise<number> => builder.locator('.builder__made--changed').count();
  /** The text of every warning about colors that are hard to see. */
  const warnings = (): Promise<string> =>
    builder.locator('cf-tooltip').evaluateAll((all) => all.map((one) => String(Reflect.get(one, 'text'))).join(' '));
  const open = async (text: string): Promise<void> => {
    await builder.locator('#file').setInputFiles({ name: 'lake.json', mimeType: 'application/json', buffer: Buffer.from(text) });
  };

  page.on('pageerror', ({ message }) => faults.push(message));
  await page.route('**/*', (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === `/${EMPTY}`) {
      return route.fulfill({ contentType: 'text/html', body: '' });
    }
    const width = WIDTHS[pathname];
    if (width !== undefined) {
      return route.fulfill({ contentType: 'text/html', body: around(width) });
    }
    const file = fileOf(pathname);
    if (!fs.existsSync(file)) {
      faults.push(`asked for ${route.request().url()}`);
      return route.abort();
    }
    return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
  });
  /** Checks that each of the texts is on show and has the contrast that text needs. */
  const readable = async (texts: readonly string[]): Promise<void> => {
    for (const text of texts) {
      const shown = builder.locator(`${text}:visible`);
      const pairs = await Promise.all(Array.from({ length: await shown.count() }, (_, index) => colorsOf(shown.nth(index))));
      expect(pairs.length, text).toBeGreaterThan(0);
      expect(Math.min(...pairs.map(([front = '', back = '']) => contrast(hexOf(front), hexOf(back)))), text).toBeGreaterThanOrEqual(FOR_TEXT);
    }
  };

  return { browser, page, builder, samples, faults, step, light, shadeOf, openNew, row, codes, addColor, marks, warnings, open, readable };
}

export type Visitor = Awaited<ReturnType<typeof newVisitor>>;
