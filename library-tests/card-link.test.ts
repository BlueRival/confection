// A card that is one link, in each engine: a click anywhere on it, the keyboard, and a button with its own click inside it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const [CARD, BUTTON] = [`${readPrefix()}-card`, `${readPrefix()}-button`];
const BODY = `<div style="width: 400px"><${CARD} heading="Guide" href="#guide" cue="Read it">
  <div slot="media" style="height: 60px">Picture</div>
  <p>What to prepare.</p>
  <div slot="footer"><span>Two minutes</span> <${BUTTON} id="save" size="sm">Save</${BUTTON}></div>
</${CARD}></div>`;

describe.each(ENGINE_NAMES)('a card with an address in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [CARD, BUTTON]);
    await page.evaluate(() => {
      const heard: string[] = [];
      Reflect.set(window, 'heard', heard);
      document.addEventListener('click', (event) => {
        const link = event.composedPath().find((one) => one instanceof HTMLAnchorElement);
        heard.push(link instanceof HTMLAnchorElement ? `link${event.ctrlKey ? ' with Ctrl' : ''}` : 'button');
        event.preventDefault();
      });
    });
  });
  beforeEach(() => page.evaluate(() => (Reflect.get(window, 'heard') as string[]).splice(0)));
  afterAll(() => browser.close());

  /** What the page heard: one entry for each click. */
  const heard = (): Promise<string[]> => page.evaluate(() => [...(Reflect.get(window, 'heard') as string[])]);

  it('opens its address by a click on the heading, the picture, the text, the cue, the space between them, and the text beside the button', async () => {
    const card = page.locator(CARD);
    const { width = 0 } = (await card.boundingBox()) ?? {};
    await card.locator('h3').click();
    await page.getByText('Picture').click({ force: true });
    await page.getByText('What to prepare.').click({ force: true });
    await card.locator('[part="cue"]').click({ force: true });
    await card.click({ position: { x: width - 4, y: 80 } });
    await page.getByText('Two minutes').click();
    expect(await heard()).toEqual(Array.from({ length: 6 }, () => 'link'));
  });

  it('leaves the button in it its own click', async () => {
    await page.locator('#save').click();
    expect(await heard()).toEqual(['button']);
  });

  it('is one Tab stop of its own, then comes the button, and Enter opens the address', async () => {
    const link = page.getByRole('link', { name: 'Guide', exact: true });
    expect(await page.getByRole('link').count()).toBe(1);
    await link.focus();
    await page.keyboard.press('Enter');
    expect(await heard()).toEqual(['link']);
    // Safari on a Mac goes to buttons only with the Option key, unless its user changes a setting.
    await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('save');
  });
});
