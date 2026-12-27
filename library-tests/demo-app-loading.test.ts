// The sample app on a slow connection, in each engine: no component shows as bare text before its code is there, and a screen appears complete.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';

const PUBLIC = path.resolve(import.meta.dirname, '..', 'site', 'pages', 'overview', 'public');
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const LOADING = /^Loading/u;

/** The text of every component that a visitor sees before its code is there. */
const bareTexts = (page: Page): Promise<readonly string[]> =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>(':not(:defined)')]
      .filter((one) => one.checkVisibility({ visibilityProperty: true }) && one.textContent.trim() !== '')
      .map((one) => `${one.localName}: ${one.textContent}`),
  );

describe.each(ENGINE_NAMES)('the sample app in %s while its files are late', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  /** Opens the app. The code of the component that `late` names comes only after `release`. */
  const openApp = async (late: string) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    const gate = Promise.withResolvers<boolean>();
    await page.route('**/*', async (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname.endsWith(`/${late}.js`)) {
        await gate.promise;
      }
      const file = path.join(PUBLIC, pathname);
      await route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
    // The browser counts the page as loaded only once the late file is there.
    await page.goto('https://demo.test/app/harbor.html#overview', { waitUntil: 'commit' });
    return { page, release: () => gate.resolve(true) };
  };

  it('shows nothing of the frame as bare text before its code is there', async () => {
    const { page, release } = await openApp('cf-app-shell');
    await page.waitForFunction(() => customElements.get('cf-button') !== undefined);
    expect(await bareTexts(page)).toEqual([]);
    release();
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.close();
  });

  it('says that a screen is loading, then shows it complete', async () => {
    const { page, release } = await openApp('cf-choropleth-map');
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.getByRole('link', { name: 'Delivery map' }).click();
    await page.getByRole('status').filter({ hasText: LOADING }).waitFor();
    expect(await bareTexts(page)).toEqual([]);
    expect(await page.getByRole('heading', { level: 1 }).count()).toBe(0);
    release();
    await page.getByRole('heading', { level: 1, name: 'Delivery map' }).waitFor();
    expect(await page.locator(':not(:defined)').count()).toBe(0);
    expect(await page.getByText(LOADING).count()).toBe(0);
    await page.close();
  });

  it('shows the last screen that was asked for, when an earlier one arrives after it', async () => {
    const { page, release } = await openApp('cf-choropleth-map');
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.getByRole('link', { name: 'Delivery map' }).click();
    await page.getByRole('link', { name: 'Finance' }).click();
    release();
    await page.getByRole('heading', { level: 1, name: 'Finance' }).waitFor();
    await page.waitForFunction(() => customElements.get('cf-choropleth-map') !== undefined);
    expect(await page.getByRole('heading', { level: 1 }).allTextContents()).toEqual(['Finance']);
    await page.close();
  });
});
