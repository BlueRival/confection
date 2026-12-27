// The way past the header and the menu for a keyboard user, on each page layout that has them, in each engine: the first Tab shows the link, and Enter puts
// the focus into the main content.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const X = readPrefix();
const MENU = '<a href="#one">One</a> <a href="#two">Two</a>';
const slotted = `<nav slot="header">${MENU}</nav><p>Content <button id="next">Next</button></p>`;
const LAYOUTS = {
  'the app shell': [`${X}-app-shell`, `<${X}-app-shell>${slotted}</${X}-app-shell>`],
  'the confirmation page': [`${X}-confirmation-page`, `<${X}-confirmation-page heading="Done">${slotted}</${X}-confirmation-page>`],
  'the sign-in page': [`${X}-sign-in-page`, `<${X}-sign-in-page heading="Sign in">${slotted}</${X}-sign-in-page>`],
  'a page of your own': [`${X}-link`, `<${X}-link variant="skip"></${X}-link><nav>${MENU}</nav><main>Content <button id="next">Next</button></main>`],
} as const;

/** The element with the focus, inside the shadow roots too. */
const focused = (page: Page) =>
  page.evaluateHandle(() => {
    let at = document.activeElement;
    while (at?.shadowRoot?.activeElement) {
      at = at.shadowRoot.activeElement;
    }
    return at;
  });

describe.each(ENGINE_NAMES)('the link past the menu in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it.each(Object.entries(LAYOUTS))('is the first Tab stop of %s, and puts the focus into the main content', async (_, [tag, html]) => {
    const page = await openLibraryPage(browser, html);
    await registerLibrary(page, [tag]);
    const link = page.getByRole('link', { name: 'Skip to main content' });
    expect(await link.evaluate((one) => getComputedStyle(one).opacity)).toBe('0');
    await page.keyboard.press('Tab');
    if ((await (await focused(page)).evaluate((one) => one?.localName)) !== 'a') {
      // Safari on a Mac goes to links only with the Option key, unless its user changes a setting.
      await page.keyboard.press('Alt+Tab');
    }
    expect(await (await focused(page)).evaluate((one) => one?.textContent?.trim())).toBe('Skip to main content');
    await expect.poll(() => link.evaluate((one) => getComputedStyle(one).opacity)).toBe('1');
    await page.keyboard.press('Enter');
    expect(await (await focused(page)).evaluate((one) => one?.localName)).toBe('main');
    await page.close();
  });
});
