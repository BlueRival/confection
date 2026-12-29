// A visitor of the page of the demo libraries, in each engine: finds a component in the menu, switches the theme and chooses another of the library's themes. The engines do not wait for
// each other, so the test has an `expect` of its own.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, BrowserContext, Page } from 'playwright';
import { afterAll, afterEach, beforeAll, describe, it } from 'vitest';
import { MOCK_DEMO, markFrames, markedFrames, modeOf } from './demo-frames.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const brands = fs.readdirSync(path.join(PAGES, 'overview', 'public', 'brands')).map((file) => path.basename(file, '.json'));
const PAGE = path.join(PAGES, 'demo-library');
const ASSETS = '/oss/confection/demo-library/_assets/';

const ORIGIN = 'https://demo.test';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};
// The page of the website, cut down to the HTML of our own, with its scripts.
const AROUND = `<!doctype html><style>iframe{width:1200px;height:800px}${fs.readFileSync(path.join(ROOT, 'site', 'public', 'theme.css'), 'utf8')}</style>${fs.readFileSync(path.join(PAGE, 'page.md'), 'utf8').replaceAll(/^```.*$/gmu, '')}<script src="/theme.js"></script><script src="/demo-choice.js"></script>`;
// The file of an address. The website serves a page without .html at its end.
const fileOf = (pathname: string): string => {
  const file = ['/theme.js', '/demo-choice.js'].includes(pathname)
    ? path.join(ROOT, 'site', 'public', pathname)
    : path.join(PAGE, 'public', pathname.replace(ASSETS, ''));
  return path.extname(file) === '' ? `${file}.html` : file;
};

// The radio buttons of the page, in their order.
const order = Array.from(AROUND.matchAll(/type="radio"[^>]*value="([a-z]+)"/gu), ([, value = '']) => value);

// The engines share the machine already, so an engine has one page open at a time.
const ONE_AT_A_TIME = { concurrent: false };

// Each engine opens another brand, at the same time.
describe.concurrent.each(ENGINE_NAMES.map((engine, index) => [engine, brands[index % brands.length] ?? ''] as const))(
  'a visitor in %s of the demo library of %s',
  (engine, brand) => {
    let browser: Browser;
    let context: BrowserContext;
    const faults: string[] = [];
    let looksAt: readonly string[] = [];
    // The brand beside this one. WebKit does not go from the last radio button on to the first.
    const back = brand === order.at(-1);
    const next = order[order.indexOf(brand) + (back ? -1 : 1)] ?? '';

    beforeAll(async () => {
      browser = await launch(engine);
      context = await browser.newContext({ viewport: { width: 1300, height: 900 }, reducedMotion: 'reduce', colorScheme: 'light' });
      context.setDefaultTimeout(30_000);
      await context.route('**/*', (route) => {
        const { origin, pathname } = new URL(route.request().url());
        if (pathname === '/') {
          return route.fulfill({ contentType: 'text/html', body: AROUND });
        }
        const library = /\/library\/([a-z]+)\/index$/u.exec(pathname)?.[1];
        if (library !== undefined && !looksAt.includes(library)) {
          return route.fulfill({ contentType: 'text/html', body: MOCK_DEMO });
        }
        const file = fileOf(pathname);
        if (origin !== ORIGIN || !fs.existsSync(file)) {
          faults.push(`asked for ${route.request().url()}`);
          return route.abort();
        }
        return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
      });
    });
    afterEach(() => Promise.all(context.pages().map((page) => page.close())));
    afterAll(() => browser.close());

    const openPage = async (libraries: readonly string[]): Promise<Page> => {
      looksAt = libraries;
      const page = await context.newPage();
      page.on('pageerror', ({ message }) => faults.push(message));
      await page.goto(`${ORIGIN}/?theme=${brand}`);
      // The menu answers no click while the browser of the library starts, which takes over 15 seconds on a busy machine.
      const shown = page.frameLocator('iframe:visible').frameLocator('#storybook-preview-iframe');
      await shown.getByRole('heading', { name: 'Component library' }).waitFor();
      await page.locator('.confection-frames').evaluate((frames) => frames.scrollIntoView());
      return page;
    };

    it('opens a component from the menu, and has one theme for the page and the demo', ONE_AT_A_TIME, async ({ expect }) => {
      const page = await openPage([brand]);
      const demo = page.frameLocator('iframe:visible');
      const shown = demo.frameLocator('#storybook-preview-iframe');
      await demo.locator('[data-item-id="components-actions"]').click();
      await demo.locator('[data-item-id="components-actions-button-cf-button"]').click();
      await demo.locator('[data-item-id="components-actions-button--docs"]').click();
      await shown.locator('#storybook-docs h1', { hasText: 'Button' }).waitFor();
      const theme = shown.locator('html');
      const paper = (): Promise<string> => shown.locator('.sbdocs-wrapper').evaluate((one) => getComputedStyle(one).backgroundColor);
      const button = page.locator('.confection-theme');
      const [mode, other] = modeOf(brand) === 'dark' ? (['dark', 'light'] as const) : (['light', 'dark'] as const);
      await expect.poll(() => theme.getAttribute('data-theme')).toBe(mode);
      expect(await button.getAttribute('aria-pressed')).toBe(String(mode === 'dark'));
      const asOpened = await paper();
      await button.click();
      await expect.poll(() => theme.getAttribute('data-theme')).toBe(other);
      await expect.poll(paper).not.toBe(asOpened);
      await demo
        .getByRole('button', { name: new RegExp(other, 'iu') })
        .first()
        .click();
      await demo.getByRole('option', { name: mode === 'dark' ? 'Dark' : 'Light' }).click();
      await expect.poll(() => theme.getAttribute('data-theme')).toBe(mode);
      await expect.poll(() => button.getAttribute('aria-pressed')).toBe(String(mode === 'dark'));
      await expect.poll(paper).toBe(asOpened);
      expect(faults).toEqual([]);
    });

    it(
      'changes the brand file and the library with the brand, by keyboard too, and keeps the component that is open',
      ONE_AT_A_TIME,
      async ({ expect }) => {
        const page = await openPage([brand, next]);
        const demo = page.frameLocator('iframe:visible');
        const shown = demo.frameLocator('#storybook-preview-iframe');
        const isOf = async (name: string): Promise<void> => {
          await expect.poll(() => page.getByRole('radio', { name }).isChecked()).toBe(true);
          expect(await page.locator('.confection-chosen:visible').getAttribute('data-brand')).toBe(name);
          await page.waitForFunction(
            (part) =>
              [...document.querySelectorAll('iframe')]
                .find((one) => one.checkVisibility({ visibilityProperty: true }))
                ?.contentWindow?.location.pathname.includes(part),
            `/${name}/`,
          );
        };
        await isOf(brand);
        await demo.locator('[data-item-id="components-actions"]').click();
        await demo.locator('[data-item-id="components-actions-button-cf-button"]').click();
        await demo.locator('[data-item-id="components-actions-button--docs"]').click();
        await shown.locator('#storybook-docs h1', { hasText: 'Button' }).waitFor();
        // Every library is loaded, and the one beside this has followed to the component, so the choice below loads nothing again.
        await page.waitForFunction(
          (count) =>
            [...document.querySelectorAll('iframe')].filter(({ contentDocument }) => {
              const preview = contentDocument?.querySelector<HTMLIFrameElement>('#storybook-preview-iframe');
              const isThere = preview?.contentDocument?.querySelector('#storybook-docs h1')?.textContent === 'Button';
              return isThere || Boolean(contentDocument?.querySelector('#mock-demo'));
            }).length === count,
          brands.length,
        );
        await markFrames(page);
        await page.getByRole('radio', { name: brand }).focus();
        await page.keyboard.press(back ? 'ArrowLeft' : 'ArrowRight');
        await isOf(next);
        await shown.locator('#storybook-docs h1', { hasText: 'Button' }).waitFor();
        expect(await markedFrames(page)).toBe(brands.length);
        expect(new URL(page.url()).search).toBe(`?theme=${next}`);
        expect(faults).toEqual([]);
      },
    );
  },
);
