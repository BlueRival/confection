// The status and the tag in each engine: each form, what a screen reader gets, and the change of a state while the page is open.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const [STATUS, TAG] = [`${prefix}-status`, `${prefix}-tag`];
const BODY = `
  <${STATUS} id="text" name="Mail" state="operational"></${STATUS}>
  <${STATUS} id="dot" form="dot" state="outage" detail="Since 9:40 AM UTC"></${STATUS}>
  <${TAG} id="pill" tone="warning" mark="tone" label="Waiting for approval"></${TAG}>
  <${TAG} id="change" tone="error" mark="decrease" label="38 orders"></${TAG}>
  <h2>Findings <${TAG} id="count" count="1204" counts="open findings"></${TAG}></h2>
  <${TAG} id="word" label="Beta" tone="brand"></${TAG}>`;

const shapeOf = (page: Page, at: string): Promise<string> => page.locator(`${at} [part="mark"]`).evaluate((mark) => getComputedStyle(mark).clipPath);

describe.each(ENGINE_NAMES)('the status and the tag in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [STATUS, TAG]);
  });
  afterAll(() => browser.close());

  it('draws an icon or a dot, and a tag as a filled shape', async () => {
    expect(await page.locator('#text [part="icon"]').isVisible()).toBe(true);
    const dot = await page.locator('#dot [part="mark"] > span').boundingBox();
    expect([Math.round(dot?.width ?? 0) > 5, Math.round((dot?.width ?? 0) - (dot?.height ?? 1))]).toEqual([true, 0]);
    const fill = (at: string): Promise<string> => page.locator(`${at} [part="base"]`).evaluate((label) => getComputedStyle(label).backgroundColor);
    expect([await fill('#dot'), (await fill('#pill')) === 'rgba(0, 0, 0, 0)']).toEqual(['rgba(0, 0, 0, 0)', false]);
  });

  it('draws the shape of a tone and of a direction, each with its own outline', async () => {
    const shapes = [await shapeOf(page, '#pill'), await shapeOf(page, '#change')];
    expect([shapes.every((one) => one.startsWith('polygon')), new Set(shapes).size]).toEqual([true, 2]);
  });

  it('is silent until the state changes, and then says the name and the new word', async () => {
    const said = page.locator('#text [part="announcer"]');
    expect(await said.textContent()).toBe('');
    await page.locator('#text').evaluate((status) => status.setAttribute('state', 'degraded'));
    await expect.poll(() => said.textContent()).toBe('Mail: Degraded');
    expect(await page.locator('#dot [part="announcer"]').textContent()).toBe('');
  });

  it('cuts a high count for the eye, and a screen reader gets all of it', async () => {
    expect(await page.locator('#count [part="label"]').innerText()).toBe('99+');
    expect(await page.getByRole('heading', { name: 'Findings 1,204 open findings', exact: true }).count()).toBe(1);
    expect(await page.locator('#word [part="base"]').innerText()).toBe('Beta');
  });
});
