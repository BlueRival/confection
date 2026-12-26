// A visitor of the demo libraries of the website, in each engine: finds a component in the menu and switches the theme. The engines do not wait for
// each other, so the test has an `expect` of its own.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const brands = fs.readdirSync(path.join(PAGES, 'overview', 'public', 'brands')).map((file) => path.basename(file, '.json'));
const publicOf = (brand: string): string => path.join(PAGES, `${brand}-demo-library`, 'public');

const ORIGIN = 'https://demo.test';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};
// The page around the demo, cut down to the button of the website and the frame.
const AROUND = `<!doctype html><button class="confection-theme" hidden>Dark mode</button><iframe title="demo" src="/library/index.html" width="1200" height="800"></iframe><script src="/theme.js"></script>`;

// Each engine opens another brand, at the same time.
describe.concurrent.each(ENGINE_NAMES.map((engine, index) => [engine, brands[index % brands.length] ?? ''] as const))(
  'a visitor in %s of the demo library of %s',
  (engine, brand) => {
    let browser: Browser;
    let context: BrowserContext;
    const faults: string[] = [];

    beforeAll(async () => {
      browser = await launch(engine);
      context = await browser.newContext({ viewport: { width: 1300, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light' });
      context.setDefaultTimeout(15_000);
      await context.route('**/*', (route) => {
        const { origin, pathname } = new URL(route.request().url());
        if (pathname === '/') {
          return route.fulfill({ contentType: 'text/html', body: AROUND });
        }
        const file = path.join(pathname === '/theme.js' ? path.join(ROOT, 'site', 'public') : publicOf(brand), pathname);
        if (origin !== ORIGIN || !fs.existsSync(file)) {
          faults.push(`asked for ${route.request().url()}`);
          return route.abort();
        }
        return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
      });
    });
    afterAll(() => browser.close());

    const openPage = async (): Promise<Page> => {
      const page = await context.newPage();
      page.on('pageerror', ({ message }) => faults.push(message));
      await page.goto(`${ORIGIN}/`);
      return page;
    };

    it('opens a component from the menu, and has one theme for the page and the demo', async ({ expect }) => {
      const page = await openPage();
      const demo = page.frameLocator('iframe[title="demo"]');
      const shown = demo.frameLocator('#storybook-preview-iframe');
      await shown.getByRole('heading', { name: 'Component library' }).waitFor();
      await demo.locator('[data-item-id="components-actions"]').click();
      await demo.locator('[data-item-id="components-actions-button"]').click();
      await demo.locator('[data-item-id="components-actions-button--docs"]').click();
      await shown.locator('#storybook-docs h1', { hasText: 'Button' }).waitFor();
      const theme = shown.locator('html');
      const paper = (): Promise<string> => shown.locator('.sbdocs-wrapper').evaluate((one) => getComputedStyle(one).backgroundColor);
      const button = page.locator('.confection-theme');
      await expect.poll(() => theme.getAttribute('data-theme')).toBe('light');
      const white = await paper();
      await button.click();
      await expect.poll(() => theme.getAttribute('data-theme')).toBe('dark');
      await expect.poll(paper).not.toBe(white);
      await demo.getByRole('button', { name: /dark/i }).first().click();
      await demo.getByRole('option', { name: 'Light' }).click();
      await expect.poll(() => theme.getAttribute('data-theme')).toBe('light');
      await expect.poll(() => button.getAttribute('aria-pressed')).toBe('false');
      await expect.poll(paper).toBe(white);
      expect(faults).toEqual([]);
    });
  },
);
