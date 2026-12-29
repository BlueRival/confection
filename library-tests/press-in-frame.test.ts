// A press inside a frame of the page closes a popup of the library, in each engine. The page gets no press from a frame, only the focus that moves
// there. A frame that is part of what the popup holds is inside it, and a press there leaves it open.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const P = readPrefix();
const TAGS = [`${P}-color-picker`, `${P}-date-picker`, `${P}-popover`];
const FRAME = 'style="width: 300px; height: 120px; border: 1px solid"';
const BODY = `<div style="display: flex; gap: 40px; padding: 24px; align-items: flex-start">
  <div style="width: 340px; display: grid; gap: 16px">
    <${P}-color-picker id="color" label="Color" value="#3366cc"></${P}-color-picker>
    <${P}-date-picker id="date" label="Date"></${P}-date-picker>
    <${P}-popover id="note" heading="Note" trigger-label="Details"><iframe id="inner" srcdoc="<p>Inside</p>" ${FRAME}></iframe></${P}-popover>
  </div>
  <iframe id="outer" srcdoc="<p>Samples</p>" ${FRAME}></iframe>
</div>`;

describe.each(ENGINE_NAMES)('a press inside a frame in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, TAGS);
  });
  afterAll(() => browser.close());

  const isOpen = (id: string): Promise<boolean> => page.locator(`#${id}`).evaluate((element) => Reflect.get(element, 'open') === true);
  // The visitor opens a popup with its button, which also brings the focus to the page: only a page that has the focus learns that it went to a frame.
  const open = async (id: string): Promise<void> => {
    await page.locator(`#${id}`).getByRole('button').first().click();
    await page.locator(`#${id}[open]`).waitFor();
  };
  const pressIn = async (frame: string): Promise<void> => {
    await page.locator(`#${frame}`).scrollIntoViewIfNeeded();
    const box = (await page.locator(`#${frame}`).boundingBox()) ?? { x: 0, y: 0, width: 0, height: 0 };
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };

  it.each(['color', 'date', 'note'])('closes the popup of #%s', async (id) => {
    await open(id);
    await pressIn('outer');
    await expect.poll(() => isOpen(id)).toBe(false);
  });

  it('leaves a popup open for a press inside a frame that the popup holds', async () => {
    await open('note');
    await pressIn('inner');
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe('inner');
    expect(await isOpen('note')).toBe(true);
  });
});
