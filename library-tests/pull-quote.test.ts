// The quotation marks of the pull quote in a browser: one at each end of the text, in the brand color, and those of the language of the page.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const quote = (id: string, more = ''): string =>
  `<figure id="${id}" ${more} class="${prefix}-pull-quote"><blockquote class="${prefix}-pull-quote__text">Every project has an owner.</blockquote></figure>`;
const body = `<div id="colors" style="color: var(--${prefix}-color-text-brand)"></div>${quote('english', 'lang="en"')}${quote('german', 'lang="de"')}`;

const markOf = (page: Page, id: string, end: '::before' | '::after') =>
  page.locator(`#${id} blockquote`).evaluate((text, pseudo) => {
    const { content, color } = getComputedStyle(text, pseudo);
    return { content: content.replace(/ \/ .*$/u, ''), color };
  }, end);

describe.each(ENGINE_NAMES)('the pull quote in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, body);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  it.each(['english', 'german'])('has a mark in the brand color at both ends of the text: %s', async (id) => {
    const color = await page.locator('#colors').evaluate((one) => getComputedStyle(one).color);
    expect(await markOf(page, id, '::before')).toEqual({ content: 'open-quote', color });
    expect(await markOf(page, id, '::after')).toEqual({ content: 'close-quote', color });
  });
});
