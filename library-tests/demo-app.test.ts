// The sample back office app of the website, in each brand and each engine: every screen draws without a fault, and the reader can work with it.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { launch } from './engines.ts';

const PUBLIC = path.resolve(import.meta.dirname, '..', 'site', 'pages', 'overview', 'public');
const BASE = '/oss/confection/overview/_assets/';
const ORIGIN = 'https://demo.test';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
/** Every brand once, a platform in the engine of that platform. */
const VISITS = [
  ['chromium', 'harbor'],
  ['firefox', 'orchard'],
  ['webkit', 'voltage'],
  ['chromium', 'android'],
  ['webkit', 'ios'],
  ['firefox', 'material'],
  ['chromium', 'nebular'],
  ['webkit', 'gazette'],
  ['firefox', 'lagoon'],
] as const;

/** The heading of each screen. */
const SCREENS = {
  overview: 'Good morning, Dana',
  monitoring: 'Monitoring',
  map: 'Delivery map',
  shipments: 'Shipments',
  planning: 'Planning',
  finance: 'Finance',
  admin: 'Administration',
};

describe.concurrent.each(VISITS)('the sample app in %s with the brand %s', (engine, brand) => {
  let browser: Browser;
  let context: BrowserContext;
  const faults: string[] = [];

  beforeAll(async () => {
    browser = await launch(engine);
    context = await browser.newContext({ viewport: { width: 1300, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light' });
    context.setDefaultTimeout(30_000);
    await context.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      const file = path.join(PUBLIC, pathname.slice(BASE.length));
      if (!pathname.startsWith(BASE) || !fs.existsSync(file)) {
        faults.push(`asked for ${route.request().url()}`);
        return route.abort();
      }
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
  });
  afterAll(() => browser.close());

  const openScreen = async (screen: string): Promise<Page> => {
    const page = await context.newPage();
    page.on('pageerror', ({ message }) => faults.push(`${screen}: ${message}`));
    await page.goto(`${ORIGIN}${BASE}app/${brand}.html#${screen}`);
    return page;
  };

  it('draws every screen with every component, and none is wider than the window', async ({ expect }) => {
    await Promise.all(
      Object.entries(SCREENS).map(async ([screen, heading]) => {
        const page = await openScreen(screen);
        await page.getByRole('heading', { level: 1, name: heading }).waitFor();
        await expect.poll(() => page.locator(':not(:defined)').count()).toBe(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1300);
      }),
    );
    expect(faults).toEqual([]);
  });

  it('opens a screen from the menu, finds a shipment, and shows the same screen in another brand', async ({ expect }) => {
    const page = await openScreen('overview');
    await page.getByRole('link', { name: 'Shipments' }).click();
    // Two steps, so that a failure says whether the click was lost or the screen came late.
    await expect.poll(() => new URL(page.url()).hash).toBe('#shipments');
    await page.getByRole('heading', { level: 1, name: 'Shipments' }).waitFor();
    await page.getByLabel('Search', { exact: true }).fill('texas');
    await expect.poll(() => page.getByText(/^\d+ of 240 shipments$/u).count()).toBe(1);
    await page.getByRole('link', { name: /^P-/u }).first().click();
    await page.getByRole('dialog', { name: /^Shipment P-/u }).waitFor();
    await page.goto(`${ORIGIN}${BASE}app/${brand === 'harbor' ? 'orchard' : 'harbor'}.html`);
    await page.getByRole('heading', { level: 1, name: 'Shipments' }).waitFor();
    expect(faults).toEqual([]);
  });
});
