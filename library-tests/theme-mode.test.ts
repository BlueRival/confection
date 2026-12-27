// Each theme comes in dark or light, whichever its brand file names, on every page with a demo and in each engine. The visitor can change it after that.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { modeOf } from './demo-frames.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const SITE = path.resolve(import.meta.dirname, '..', 'site');
const read = (...parts: string[]): string => fs.readFileSync(path.join(SITE, ...parts), 'utf8');
const PAGES = ['demo-library', 'parcel-demo-app', 'support-desk-demo-app'];
const ORIGIN = 'https://demo.test';
/** What stands in each frame in place of a demo: a page that follows the stored choice, as the demos do. */
const MOCK = `<!doctype html><main>Mock</main><script>
  const key = 'confection-demo-theme';
  const show = (mode) => { document.documentElement.dataset.theme = mode; };
  show(sessionStorage.getItem(key));
  addEventListener('storage', (event) => { if (event.key === key) show(event.newValue); });
</script>`;
// The scripts stand in both orders, since each page loads them on their own.
const SCRIPTS = { 'theme.js': ['theme.js', 'demo-choice.js'], 'demo-choice.js': ['demo-choice.js', 'theme.js'] } as const;

describe.each(PAGES)('the choices on the page %s', (page) => {
  it('name dark or light as the brand file does', () => {
    const choices = Array.from(read('pages', page, 'page.md').matchAll(/value="([a-z]+)" data-mode="([a-z]+)"/gu), ([, brand = '', mode]) => [
      brand,
      mode,
    ]);
    expect(choices.length).toBeGreaterThan(5);
    expect(choices).toEqual(choices.map(([brand = '']) => [brand, modeOf(brand)]));
  });
});

describe.each(ENGINE_NAMES)('a visitor in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (firstScript: keyof typeof SCRIPTS, query: string) => {
    const page = await browser.newPage();
    const scripts = SCRIPTS[firstScript].map((name) => `<script src="/${name}"></script>`).join('');
    await page.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname.endsWith('.js')) {
        return route.fulfill({ contentType: 'text/javascript', body: read('public', path.basename(pathname)) });
      }
      return route.fulfill({
        contentType: 'text/html',
        body: pathname === '/' ? `<!doctype html>${read('pages', 'parcel-demo-app', 'page.md')}${scripts}` : MOCK,
      });
    });
    await page.goto(`${ORIGIN}/${query}`);
    /** The mode of the switch, and that of every demo. */
    const modes = async (): Promise<string[]> => {
      const pressed = await page.locator('.confection-theme').getAttribute('aria-pressed');
      const demos = await page.evaluate(() =>
        [...document.querySelectorAll('iframe')].map((one) => one.contentDocument?.documentElement.dataset['theme'] ?? 'none'),
      );
      return [...new Set([pressed === 'true' ? 'dark' : 'light', ...demos])];
    };
    return { page, modes };
  };

  it('gets each theme in its own mode, and keeps a change of it until the next choice', async () => {
    const { page, modes } = await open('theme.js', '');
    await expect.poll(modes).toEqual([modeOf('harbor')]);
    for (const brand of ['voltage', 'orchard', 'nebular', 'ios']) {
      await page.locator(`input[value="${brand}"]`).check({ force: true });
      await expect.poll(modes).toEqual([modeOf(brand)]);
    }
    await page.locator('.confection-theme').click();
    await expect.poll(modes).toEqual(['dark']);
    await page.locator('input[value="android"]').check({ force: true });
    await expect.poll(modes).toEqual(['light']);
    await page.close();
  });

  it.each(['theme.js', 'demo-choice.js'] as const)('gets the theme that a link names in its mode, when %s runs first', async (first) => {
    const { page, modes } = await open(first, '?theme=nebular');
    await expect.poll(modes).toEqual(['dark']);
    await page.close();
  });
});
