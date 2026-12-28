// The limit on the text of a field in each engine, with real typing: text goes on past the limit or is cut, and the cursor stays where the person types.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const [INPUT, AREA] = [`${readPrefix()}-text-input`, `${readPrefix()}-textarea`];
const BODY = `<form><${INPUT} id="warn" label="Title" maxlength="10" character-count="over"></${INPUT}>
  <${AREA} id="stop" label="Note" maxlength="10" character-count="always" over-limit="stop"></${AREA}></form>`;

describe.each(ENGINE_NAMES)('a limit on the text of a field in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [INPUT, AREA]);
  });
  afterAll(() => browser.close());

  const isValid = (): Promise<boolean | undefined> => page.evaluate(() => document.querySelector('form')?.checkValidity());

  it('lets a person type past the limit, shows an error, and holds the form until the text is short enough', async () => {
    const box = page.locator('#warn #control');
    await box.click();
    await page.keyboard.type('Quarterly report');
    expect(await box.inputValue()).toBe('Quarterly report');
    // The field draws itself again after the last key.
    await expect.poll(() => page.locator('#warn [part="count"]').innerText()).toBe('6 characters too many');
    expect(await page.locator('#warn #error').innerText()).toContain('Shorten this to 10 characters or fewer');
    expect(await isValid()).toBe(false);
    await box.fill('Quarterly');
    await page.locator('#warn #error').waitFor({ state: 'detached' });
    await expect.poll(isValid).toBe(true);
  });

  it('cuts the end off a text that is too long, says how much, and leaves the cursor in its place', async () => {
    const box = page.locator('#stop #control');
    await box.click();
    // The text arrives at once, as it does with a paste.
    await page.keyboard.insertText('One two three four');
    expect(await box.inputValue()).toBe('One two th');
    await expect.poll(() => page.locator('#stop [part="cut"]').innerText()).toBe('8 characters were cut off');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.type('XY');
    expect(await box.inputValue()).toBe('One two XY');
  });
});
