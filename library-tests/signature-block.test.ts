// A signature block in each engine: it is never cut at the end of a page, a picture of a signature fits the room for it, and two people sign side by side.
// A column ends as a printed page does, and every engine can show it without a printer.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const BLOCK = `${readPrefix()}-signature-block`;
const signer = (content = ''): string => `<${BLOCK}-signer name="Maria Torres" job-title="Director">${content}</${BLOCK}-signer>`;
const PICTURE = '<svg id="picture" width="2000" height="400" viewBox="0 0 2000 400"></svg>';
const BODY = `<div id="pages" style="columns: 2; column-gap: 0; column-fill: auto; height: 300px; width: 1200px">
  <p style="height: 220px; margin: 0">Letter</p><${BLOCK} id="letter" closing="Sincerely,">${signer()}</${BLOCK}></div>
  <${BLOCK} id="paper" lines style="width: 600px">${signer(PICTURE)}${signer()}</${BLOCK}>
  <${BLOCK} id="online" signing="online">${signer()}</${BLOCK}>`;

describe.each(ENGINE_NAMES)('a signature block in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [BLOCK]);
  });
  afterAll(() => browser.close());

  const box = async (selector: string) => {
    const found = await page.locator(selector).boundingBox();
    if (found === null) {
      throw new Error(`${selector} is not shown`);
    }
    return found;
  };

  it('goes to the next page as a whole when it does not fit on this one', async () => {
    const parts = await Promise.all(['closing', 'name'].map((part) => box(`#letter [part="${part}"]`)));
    expect(parts.map(({ x }) => x)).toEqual([600, 600]);
  });

  it('keeps a picture of a signature in the room for it', async () => {
    const [picture, space] = [await box('#picture'), await box('#paper [part="signer"]:first-child [part="space"]')];
    expect(picture.width).toBeLessThanOrEqual(space.width);
    expect(picture.height).toBeLessThanOrEqual(space.height + 1);
  });

  it('shows the icon of an approval', async () => {
    const { width, height } = await box('#online [part="icon"]');
    expect([width, height]).toEqual([20, 20]);
  });

  it('sets two people side by side', async () => {
    const [first, second] = [await box('#paper [part="signer"]:first-child'), await box('#paper [part="signer"]:last-child')];
    expect(first.y).toBe(second.y);
    expect(second.x).toBeGreaterThan(first.x + first.width);
  });
});
