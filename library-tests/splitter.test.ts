// The splitter in each engine: the pointer moves the handle, a frame in a pane does not catch it, and narrow panes come under each other.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-splitter`;
const BODY = `<div id="room" style="width: 1000px"><${TAG} id="split" style="height: 300px"><div slot="start" id="list" style="height: 900px">List</div><iframe slot="end" id="frame" srcdoc="<p>Text</p>" style="width: 100%; height: 100%; border: 0"></iframe></${TAG}></div>`;

describe.each(ENGINE_NAMES)('a splitter in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TAG]);
    await page.locator('#split [role="separator"]').waitFor();
  });
  afterAll(() => browser.close());

  const box = async (selector: string): Promise<{ x: number; y: number; width: number; height: number }> => {
    const found = await page.locator(selector).boundingBox();
    return found ?? { x: -1, y: -1, width: -1, height: -1 };
  };

  it('follows the mouse over a frame, and stops at its limit', async () => {
    const start = await box('#split');
    const handle = await box('#split [role="separator"]');
    expect(handle.width).toBeGreaterThanOrEqual(24);
    await page.mouse.move(handle.x + handle.width / 2, handle.y + 40);
    await page.mouse.down();
    await page.mouse.move(start.x + 700, handle.y + 40, { steps: 5 });
    await expect.poll(async () => Math.round((await box('#split [part="start"]')).width / 10)).toBe(68);
    await page.mouse.move(start.x + 990, handle.y + 40, { steps: 3 });
    await page.mouse.up();
    await expect.poll(() => page.locator('#split [role="separator"]').getAttribute('aria-valuenow')).toBe('80');
    await page.mouse.move(start.x + 300, handle.y + 40);
    expect(await page.locator('#split [role="separator"]').getAttribute('aria-valuenow')).toBe('80');
  });

  it('keeps its height, and scrolls a pane that holds more', async () => {
    expect((await box('#split')).height).toBe(300);
    const sizes = await page.locator('#split [part="start"]').evaluate((pane) => [pane.clientHeight, pane.scrollHeight]);
    expect(sizes).toEqual([300, 900]);
  });

  it('puts the panes under each other, without the handle, where they are too narrow', async () => {
    await page.locator('#room').evaluate((room) => room.setAttribute('style', 'width: 400px'));
    await expect.poll(() => page.locator('#split [role="separator"]').isVisible()).toBe(false);
    const [first, second] = [await box('#split [part="start"]'), await box('#split [part="end"]')];
    expect(first.width).toBe(400);
    expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  });
});
