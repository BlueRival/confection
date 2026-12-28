// The overlay in each engine: it keeps the mouse and the keyboard off the content, and gives the focus back.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const TAG = `${PREFIX}-loading-overlay`;
const FIELD = `${PREFIX}-text-input`;
const BODY = `<button id="before">Before</button><${TAG} id="region"><${FIELD} id="street" label="Street"></${FIELD}><button id="save">Save</button><div style="height: 2000px"></div></${TAG}><button id="after">After</button>`;

describe.each(ENGINE_NAMES)('a loading overlay in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TAG, FIELD]);
  });
  afterAll(() => browser.close());

  const load = (isLoading: boolean): Promise<void> =>
    page.locator('#region').evaluate((host, value) => {
      Object.assign(host, { loading: value });
    }, isLoading);
  const focused = (): Promise<string> => page.evaluate(() => document.activeElement?.id ?? '');
  const isBlocked = (): Promise<boolean> => page.locator('#region [part="content"]').evaluate((content) => content.hasAttribute('inert'));

  it('keeps clicks and the Tab key off the content, with its message in sight', async () => {
    await page.locator('#save').evaluate((button) => button.addEventListener('click', () => button.setAttribute('data-clicked', '')));
    const box = await page.locator('#save').boundingBox();
    await load(true);
    await expect.poll(isBlocked).toBe(true);
    await page.mouse.click((box?.x ?? 0) + 5, (box?.y ?? 0) + 5);
    expect(await page.locator('#save').getAttribute('data-clicked')).toBeNull();
    const message = page.locator('#region [part="message"]');
    await message.waitFor();
    const { y } = (await message.boundingBox()) ?? { y: -1 };
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(page.viewportSize()?.height ?? 0);
    await page.locator('#before').focus();
    // Safari steps from button to button only with the Option key.
    await page.keyboard.press(engine === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
    expect(await focused()).toBe('after');
    await load(false);
    await expect.poll(isBlocked).toBe(false);
  });

  it('gives the focus back to the field that had it', async () => {
    await page.locator('#street input').focus();
    await load(true);
    await expect.poll(isBlocked).toBe(true);
    await load(false);
    await expect.poll(isBlocked).toBe(false);
    expect(await focused()).toBe('street');
    await page.keyboard.type('Harbor');
    expect(await page.locator('#street input').inputValue()).toBe('Harbor');
  });
});
