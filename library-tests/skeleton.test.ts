// The skeleton in each engine: every shape takes space, a page can arrange shapes itself, and the content takes their place.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const SKELETON = `${readPrefix()}-skeleton`;
const SHAPES = ['text', 'title', 'circle', 'box', 'card', 'list', 'row', 'chart'];
const BODY = `<div style="inline-size:600px">
  ${SHAPES.map((shape) => `<${SKELETON} id="${shape}" shape="${shape}"></${SKELETON}>`).join('')}
  <div style="display:flex;gap:10px"><${SKELETON} id="photo" shape="circle" width="50px"></${SKELETON}><${SKELETON} id="name" shape="title" style="flex:1"></${SKELETON}></div>
  <${SKELETON} id="orders" shape="row" count="2" label="Loading orders" loaded-label="Orders loaded"><p id="content">Two orders</p></${SKELETON}>
</div>`;

const sizeOf = async (page: Page, id: string): Promise<{ width: number; height: number }> => {
  const box = await page.locator(`#${id}`).boundingBox();
  return { width: box?.width ?? 0, height: box?.height ?? 0 };
};

describe.each(ENGINE_NAMES)('a skeleton in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [SKELETON]);
  });
  afterAll(() => browser.close());

  it('takes space in every shape, and a circle only as much as it is wide', async () => {
    for (const shape of SHAPES) {
      const { width, height } = await sizeOf(page, shape);
      expect([shape, height > 15, shape === 'circle' ? width < 100 : width === 600]).toEqual([shape, true, true]);
    }
    expect(await sizeOf(page, 'photo')).toEqual({ width: 50, height: 50 });
    expect((await sizeOf(page, 'name')).width).toBe(540);
  });

  it('gives its place to the content, and says so', async () => {
    const [content, status] = [page.locator('#content'), page.locator('#orders [role="status"]')];
    expect([await content.isVisible(), await status.textContent()]).toEqual([false, 'Loading orders']);
    await page.locator('#orders').evaluate((skeleton) => Object.assign(skeleton, { loaded: true }));
    await expect.poll(() => content.isVisible()).toBe(true);
    await expect.poll(() => status.textContent()).toBe('Orders loaded');
    await expect.poll(() => status.textContent(), { timeout: 5000 }).toBe('');
  });
});
