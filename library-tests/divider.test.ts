// The divider in a browser: a line across the page has the width of its container, an upright one the height of its row, and the brand colors run along
// the line.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const line = (id: string, looks: readonly string[]): string =>
  `<hr id="${id}" class="${prefix}-divider ${looks.map((look) => `${prefix}-divider--${look}`).join(' ')}">`;
const tokens = `--${prefix}-border-width-thin: 1px; --${prefix}-border-width-thick: 3px; --${prefix}-border-width-heavy: 6px; --${prefix}-space-100: 8px`;
const row = [
  line('up', ['vertical']),
  line('up-strong', ['vertical', 'strong']),
  line('up-brand', ['vertical', 'brand']),
  line('up-thick', ['vertical', 'brand', 'thick']),
];
const body = `<div style="inline-size: 400px; ${tokens}">${line('plain', [])}${line('strong', ['strong'])}${line('brand', ['brand'])}${line('thick', ['brand', 'thick'])}
<div class="${prefix}-cluster"><div style="block-size: 50px">Text</div>${row.join('')}</div></div>`;

const pictureOf = (page: Page, id: string): Promise<string> => page.locator(`#${id}`).evaluate((one) => getComputedStyle(one).backgroundImage);

describe.each(ENGINE_NAMES)('the divider in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, body);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  it.each([
    { id: 'plain', size: [400, 1] },
    { id: 'strong', size: [400, 3] },
    { id: 'brand', size: [400, 6] },
    { id: 'thick', size: [400, 8] },
    { id: 'up', size: [1, 50] },
    { id: 'up-strong', size: [3, 50] },
    { id: 'up-brand', size: [6, 50] },
    { id: 'up-thick', size: [8, 50] },
  ])('draws $id with the size $size', async ({ id, size }) => {
    const box = await page.locator(`#${id}`).boundingBox();
    expect([box?.width, box?.height].map((side = 0) => Math.round(side * 100) / 100)).toEqual(size);
  });

  it('runs the brand colors along the line', async () => {
    expect(await pictureOf(page, 'brand')).toMatch(/^linear-gradient\((?:to right|90deg), /u);
    // "to bottom" is the direction a gradient has by itself, so a browser may leave it out.
    expect(await pictureOf(page, 'up-brand')).toMatch(/^linear-gradient\((?:to bottom, |180deg, )?rgb/u);
  });
});
