// The chat in each engine: it stays at the newest message, leaves a user who reads further up alone, and keeps wide content inside a message.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const CHAT = `${PREFIX}-chat`;
const MESSAGE = `${PREFIX}-chat-message`;
const message = (text: string, more = 'author="Mara"'): string => `<${MESSAGE} ${more}><p>${text}</p></${MESSAGE}>`;
const BODY = `<div style="width: 320px"><${CHAT} id="chat" style="height: 300px">${message('Hello').repeat(12)}</${CHAT}></div>`;

describe.each(ENGINE_NAMES)('a chat in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [CHAT, MESSAGE]);
    await page.locator('#chat [role="log"]').waitFor();
  });
  afterAll(() => browser.close());

  const list = () => page.locator('#chat [role="log"]');
  // A browser rounds the place of a scroll, so the end can be one pixel away.
  const toEnd = (): Promise<number> => list().evaluate((log) => Math.round(log.scrollHeight - log.scrollTop - log.clientHeight));
  const add = (html: string): Promise<void> => page.locator('#chat').evaluate((chat, more) => chat.insertAdjacentHTML('beforeend', more), html);

  it('starts at the newest message, and stays there as one arrives and grows', async () => {
    await expect.poll(toEnd).toBeLessThanOrEqual(1);
    await add(message('First part.', 'author="Tomas" id="long"'));
    await page.locator('#long p').evaluate((text) => {
      text.textContent = 'More words. '.repeat(80);
    });
    await expect.poll(async () => (await page.locator('#long').boundingBox())?.height ?? 0).toBeGreaterThan(300);
    await expect.poll(toEnd).toBeLessThanOrEqual(1);
    expect(await toEnd()).toBeLessThanOrEqual(1);
  });

  it('leaves a user who reads further up alone, until they ask for the new message', async () => {
    await list().evaluate((log) => log.scrollTo(0, 100));
    await expect.poll(() => list().evaluate((log) => log.scrollTop)).toBe(100);
    // The event of the scroll comes with the next picture on the screen.
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    await add(message('A new one'));
    const newest = page.locator('#chat [part="newest"]');
    await newest.waitFor();
    expect(await list().evaluate((log) => log.scrollTop)).toBe(100);
    await newest.click();
    await expect.poll(toEnd).toBeLessThanOrEqual(1);
    await newest.waitFor({ state: 'detached' });
    expect(await newest.count()).toBe(0);
  });

  it('keeps a long word, code and a wide picture inside the message', async () => {
    const wide = `<${MESSAGE} own id="wide"><p>${'long'.repeat(60)}</p><pre>${'code '.repeat(60)}</pre><img alt="" width="900" height="20" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></${MESSAGE}>`;
    await add(wide);
    await page.locator('#wide [part="bubble"]').waitFor();
    const bubble = await page.locator('#wide [part="bubble"]').boundingBox();
    expect(bubble?.width).toBeLessThanOrEqual(320);
    expect(await list().evaluate((log) => log.scrollWidth - log.clientWidth)).toBe(0);
    expect((await page.locator('#wide img').boundingBox())?.width).toBeLessThan(bubble?.width ?? 0);
  });
});
