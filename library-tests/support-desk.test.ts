// The page of the support desk app, site/pages/support-desk-demo-app: it opens the brand that its link names, and changes the brand in place.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';

const PAGES = path.resolve(import.meta.dirname, '..', 'site', 'pages');
const DESK = path.join(PAGES, 'support-desk-demo-app');
const SHOWN = path.join(PAGES, 'overview', 'public');
const ASSETS = '/oss/confection/overview/_assets/';
const ORIGIN = 'https://demo.test';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const brands = fs.readdirSync(path.join(SHOWN, 'brands')).map((file) => path.basename(file, '.json'));
const markdown = fs.readFileSync(path.join(DESK, 'page.md'), 'utf8');
// The bar with the brands and the frame, as the page has them.
const PARTS = markdown.split('\n').filter((line) => /^<(?:div class="confection-app-bar"|iframe)/u.test(line));
const BODY = `<!doctype html><style>iframe { box-sizing: border-box; width: 1200px; height: 300px }</style>${PARTS.join('')}<script src="/support-desk.js"></script>`;

/** The file of the folder site for an address, as the website finds it: a page has no ending in its address. */
const fileOf = (pathname: string): string => {
  if (pathname === '/support-desk.js') {
    return path.join(DESK, 'public', 'support-desk.js');
  }
  const file = path.join(SHOWN, pathname.slice(ASSETS.length));
  return path.extname(file) === '' ? `${file}.html` : file;
};

/** The brands whose links are marked as the one that shows. */
const marked = (page: Page): Promise<string[]> => page.locator('a[aria-current]').allTextContents();
const styles = (page: Page): Promise<string> =>
  page
    .frameLocator('iframe')
    .locator('html')
    .evaluate((root) => root.ownerDocument.querySelector('base')?.getAttribute('href') ?? '');
/** What a pattern finds in a text, in the order of the alphabet. */
const linked = (text: string, link: RegExp): string[] => Array.from(text.matchAll(link), (match) => match[1] ?? '').toSorted();

describe.concurrent.each(ENGINE_NAMES)('the page of the support desk app in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (search: string): Promise<Page> => {
    const page = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    await page.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/') {
        return route.fulfill({ contentType: 'text/html', body: BODY });
      }
      const file = fileOf(pathname);
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
    await page.goto(`${ORIGIN}/${search}`);
    return page;
  };
  it('opens the brand of the link, changes it in place, and is as high as the app', async ({ expect }) => {
    const page = await open('?brand=orchard');
    await expect.poll(() => styles(page)).toBe(`${ASSETS}demo/orchard/`);
    expect(await marked(page)).toEqual(['Orchard']);
    await page.getByRole('link', { name: 'Voltage' }).click();
    await expect.poll(() => styles(page)).toBe(`${ASSETS}demo/voltage/`);
    expect(await marked(page)).toEqual(['Voltage']);
    const main = page.frameLocator('iframe').locator('main');
    // The frame is as high as the app, rounded up to a whole pixel.
    const spare = async (): Promise<number> => {
      const height = await main.evaluate((one) => one.getBoundingClientRect().height);
      return Math.floor((await page.locator('iframe').evaluate((one) => one.clientHeight)) - height);
    };
    await expect.poll(spare).toBe(0);
  });

  it.for(['', '?brand=nobody'])('shows the first brand for "%s"', async (search, { expect }) => {
    const page = await open(search);
    await expect.poll(() => styles(page)).toBe(`${ASSETS}demo/harbor/`);
    expect(await marked(page)).toEqual(['Harbor']);
  });
});

describe('the links to the support desk app', () => {
  it('are on the project page and on its own page, one for each brand', ({ expect }) => {
    const section = fs.readFileSync(path.join(PAGES, 'overview', 'examples', '1-try.md'), 'utf8');
    expect(linked(section, /href="\/oss\/confection\/support-desk-demo-app\?brand=([a-z]+)"/gu)).toEqual(brands.toSorted());
    expect(linked(markdown, /data-brand="([a-z]+)"/gu)).toEqual(brands.toSorted());
  });
});
