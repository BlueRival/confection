// The demo libraries of the website, site/pages/<brand>-demo-library: each shows the library as it is now, its page shows the brand file it was built
// from, and in each engine a visitor finds a component, changes it and switches the theme.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';
import { sourceOf } from '../builder/site-demo/source-of-demos.ts';
import { MADE_FROM } from '../builder/site-demo/write-demo-libraries.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const BRANDS = path.join(PAGES, 'overview', 'public', 'brands');
const brands = fs.readdirSync(BRANDS).map((file) => path.basename(file, '.json'));
const read = (...parts: string[]): string => fs.readFileSync(path.join(...parts), 'utf8');
const pageOf = (brand: string): string => path.join(PAGES, `${brand}-demo-library`);
const libraryOf = (brand: string): string => path.join(pageOf(brand), 'public', 'library');

describe.each(brands)('the demo library of %s', (brand) => {
  it('was built from the library as it is now. If not, run npm run -s build:all and then npm run -s build:site-demo', () => {
    const { source } = z.object({ source: z.string() }).parse(JSON.parse(read(libraryOf(brand), MADE_FROM)));
    expect(source).toBe(sourceOf(ROOT, path.join(BRANDS, `${brand}.json`)));
  });

  it('has every sample of every component', () => {
    const { items } = libraryDescriptionSchema.parse(JSON.parse(read(ROOT, 'dist', 'library.json')));
    const { entries } = z
      .object({ entries: z.record(z.string(), z.object({ type: z.string(), title: z.string() })) })
      .parse(JSON.parse(read(libraryOf(brand), 'index.json')));
    const stories = Object.values(entries).filter(({ type, title }) => type === 'story' && title.startsWith('Components/'));
    expect(stories).toHaveLength(items.flatMap(({ samples }) => samples).length);
  });

  it('has a page that shows the whole brand file, offers it as a file, and is linked from the project page', () => {
    const page = read(pageOf(brand), 'page.md');
    const [, shown] = new RegExp(`\`\`\`javascript ${brand}\\.json\\n(.*?)\`\`\``, 's').exec(page) ?? [];
    expect(shown?.trim()).toBe(read(BRANDS, `${brand}.json`).trim());
    expect(page).toContain(`href="/oss/confection/overview/_assets/brands/${brand}.json" download=`);
    expect(read(PAGES, 'overview', 'examples', '1-try.md')).toContain(`href="/oss/confection/${brand}-demo-library"`);
  });
});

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
        const file = path.join(pathname === '/theme.js' ? path.join(ROOT, 'site', 'public') : path.dirname(libraryOf(brand)), pathname);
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

    it('opens a component from the menu, changes it, and has one theme for the page and the demo', async ({ expect: engineExpect }) => {
      const page = await openPage();
      const demo = page.frameLocator('iframe[title="demo"]');
      const shown = demo.frameLocator('#storybook-preview-iframe');
      await shown.getByRole('heading', { name: 'Component library' }).waitFor();
      await demo.locator('[data-item-id="components-actions"]').click();
      await demo.locator('[data-item-id="components-actions-button"]').click();
      await demo.locator('[data-item-id="components-actions-button--docs"]').click();
      await shown.locator('#storybook-docs h1', { hasText: 'Button' }).waitFor();
      const theme = shown.locator('html');
      const button = page.locator('.confection-theme');
      await engineExpect.poll(() => theme.getAttribute('data-theme')).toBe('light');
      await button.click();
      await engineExpect.poll(() => theme.getAttribute('data-theme')).toBe('dark');
      await demo.getByRole('button', { name: /dark/i }).first().click();
      await demo.getByRole('option', { name: 'Light' }).click();
      await engineExpect.poll(() => theme.getAttribute('data-theme')).toBe('light');
      await engineExpect.poll(() => button.getAttribute('aria-pressed')).toBe('false');
      engineExpect(faults).toEqual([]);
    });
  },
);
