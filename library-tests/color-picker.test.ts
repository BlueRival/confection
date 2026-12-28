// A color picker in each engine: the area with the pointer and with the keyboard, the sliders, and what the form sends.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PICKER = `${readPrefix()}-color-picker`;
const BODY = `<form style="inline-size:400px">
  <${PICKER} name="color" label="Label color" value="#3366cc"></${PICKER}>
</form>`;

const sent = (page: Page): Promise<string> =>
  page.evaluate(() => JSON.stringify(new FormData(document.querySelector('form') ?? undefined).get('color')));

// The place in the area at a share of its width and its height.
async function placeIn(page: Page, across: number, down: number): Promise<readonly [number, number]> {
  const box = await page.locator('[part="area"]').boundingBox();
  return [(box?.x ?? 0) + (box?.width ?? 0) * across, (box?.y ?? 0) + (box?.height ?? 0) * down];
}

describe.each(ENGINE_NAMES)('a color picker in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [PICKER]);
    return () => page.close();
  });
  afterAll(() => browser.close());

  it('follows the pointer in the area, also when it leaves the area', async () => {
    await page.locator('[part="button"]').click();
    // It waits until the popup stands still.
    await page.locator('[part="area"]').hover();
    await page.mouse.down();
    await page.mouse.move(...(await placeIn(page, 1.2, -0.2)));
    await expect.poll(() => sent(page)).toBe('"#0055ff"');
    await page.mouse.up();
    await page.mouse.move(...(await placeIn(page, 0.2, 0.9)));
    expect(await sent(page)).toBe('"#0055ff"');
  });

  it('works with the keyboard alone, and gives the focus back to the button', async () => {
    await page.locator('input[type="text"]').focus();
    await page.keyboard.press('Alt+ArrowDown');
    await expect.poll(() => page.locator('#strength').evaluate((node) => node.matches(':focus'))).toBe(true);
    // The mark in the area stands for the two sliders of it: neither shows a knob of its own, also not with the focus.
    expect(await page.locator('#strength').evaluate((node) => getComputedStyle(node).opacity)).toBe('0');
    await page.keyboard.press('ArrowUp');
    await expect.poll(() => page.locator('#brightness').getAttribute('aria-valuetext')).toBe('81%');
    await page.locator('#hue').focus();
    await page.keyboard.press('Home');
    await expect.poll(() => sent(page)).toBe('"#cf3434"');
    await page.keyboard.press('Escape');
    await expect.poll(() => page.locator('[part="button"]').evaluate((node) => node.matches(':focus'))).toBe(true);
    expect(await page.locator('[part="popup"]').getAttribute('role')).toBe('dialog');
  });

  it('refuses a text that is no color, and keeps it in the field', async () => {
    const field = page.locator('input[type="text"]');
    await field.fill('#33zz');
    await field.blur();
    await expect.poll(() => page.locator('#error').count()).toBe(1);
    expect([await field.inputValue(), await sent(page)]).toEqual(['#33zz', '""']);
  });
});
