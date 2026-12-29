// The pages of the two sample apps, site/pages/big-demo-app (the parcel app) and small-demo-app (the support desk app): each opens the brand that its link names, and changes the brand
// in place, with the button for the brand file. Every brand is loaded before it is chosen, so a choice only shows what is there.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, it } from 'vitest';
import { MOCK_DEMO, markFrames, markedFrames } from './demo-frames.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const SITE = path.resolve(import.meta.dirname, '..', 'site');
const PAGES = path.join(SITE, 'pages');
const SHOWN = path.join(PAGES, 'overview', 'public');
const ASSETS = '/oss/confection/overview/_assets/';
const ORIGIN = 'https://demo.test';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const brands = fs.readdirSync(path.join(SHOWN, 'brands')).map((file) => path.basename(file, '.json'));
/** The folder of the page of each app, which is the end of its address and says its menu label: Big demo app, Small demo app. */
const PAGE_OF: Readonly<Record<string, string>> = { parcel: 'big-demo-app', 'support-desk': 'small-demo-app' };
const markdownOf = (app: string): string => fs.readFileSync(path.join(PAGES, PAGE_OF[app] ?? '', 'page.md'), 'utf8');
// The page of the website, cut down to the HTML of our own, with the script of the choice.
const bodyOf = (app: string): string =>
  `<!doctype html><style>iframe { box-sizing: border-box; width: 1200px; height: 300px }${fs.readFileSync(path.join(SITE, 'public', 'theme.css'), 'utf8')}</style>${markdownOf(app)}<script src="/demo-choice.js"></script>`;

/** The file of the folder site for an address, as the website finds it: a page has no ending in its address. */
const fileOf = (pathname: string): string => {
  const file = pathname === '/demo-choice.js' ? path.join(SITE, 'public', 'demo-choice.js') : path.join(SHOWN, pathname.slice(ASSETS.length));
  return path.extname(file) === '' ? `${file}.html` : file;
};

/** The brand that a page shows: the one that is chosen, the one whose file the button offers, and the page in the frame. */
const shownBy = async (page: Page): Promise<string[]> => [
  await page.locator('input:checked').inputValue(),
  await page.getByRole('link', { name: /^Download the .+ Brand File$/u }).innerText(),
  await page.evaluate(
    () =>
      [...document.querySelectorAll('iframe')].find((one) => one.checkVisibility({ visibilityProperty: true }))?.contentWindow?.location.pathname ??
      '',
  ),
];
const brandOf = (app: 'demo' | 'app', brand: string, name: string): string[] => [
  brand,
  `Download the ${name} Brand File`,
  `${ASSETS}${app}/${brand}`,
];
/** Waits until every app has loaded, and each that the test looks at has followed to this screen. */
const everyAppIsAt = (page: Page, screen: string) =>
  page.waitForFunction(
    ([title, count]) =>
      [...document.querySelectorAll('iframe')].filter(({ contentDocument }) => {
        const isThere = contentDocument?.title === title && contentDocument.querySelector('.app-screen > *') !== null;
        return isThere || Boolean(contentDocument?.querySelector('#mock-demo'));
      }).length === count,
    [screen, brands.length] as const,
  );
/** What a pattern finds in a text, in the order of the alphabet. */
const linked = (text: string, link: RegExp): string[] => Array.from(text.matchAll(link), (match) => match[1] ?? '').toSorted();

describe.concurrent.each(ENGINE_NAMES)('the pages of the sample apps in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  // Opens the page of an app, with the demos that the test looks at.
  const open = async (app: string, search: string, looksAt: readonly string[]): Promise<Page> => {
    const page = await browser.newPage({ viewport: { width: 1300, height: 900 } });
    await page.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/') {
        return route.fulfill({ contentType: 'text/html', body: bodyOf(app) });
      }
      const demo = /\/(?:demo|app)\/([a-z]+)$/u.exec(pathname)?.[1];
      if (demo !== undefined && !looksAt.includes(demo)) {
        return route.fulfill({ contentType: 'text/html', body: MOCK_DEMO });
      }
      const file = fileOf(pathname);
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
    await page.goto(`${ORIGIN}/${search}`);
    return page;
  };

  it('changes the brand of the support desk in place, and is as high as the app', async ({ expect }) => {
    const page = await open('support-desk', '?theme=orchard', ['orchard', 'voltage']);
    await expect.poll(() => shownBy(page)).toEqual(brandOf('demo', 'orchard', 'Orchard'));
    await page.getByRole('radio', { name: 'Voltage' }).check();
    await expect.poll(() => shownBy(page)).toEqual(brandOf('demo', 'voltage', 'Voltage'));
    const main = page.frameLocator('iframe:visible').locator('main');
    // The frame is as high as the app, rounded up to a whole pixel.
    const spare = async (): Promise<number> => {
      const height = await main.evaluate((one) => one.getBoundingClientRect().height);
      return Math.floor((await page.locator('iframe:visible').evaluate((one) => one.clientHeight)) - height);
    };
    await expect.poll(spare).toBe(0);
    expect(await page.getByRole('radio', { name: 'Voltage' }).isChecked()).toBe(true);
  });

  it('changes the brand of the parcel app by keyboard, and keeps the screen that is open', async ({ expect }) => {
    const page = await open('parcel', '', ['harbor', 'orchard']);
    await expect.poll(() => shownBy(page)).toEqual(brandOf('app', 'harbor', 'Harbor'));
    const app = page.frameLocator('iframe:visible');
    await app.getByRole('link', { name: 'Shipments' }).click();
    await app.getByRole('heading', { level: 1, name: 'Shipments' }).waitFor();
    await page.getByRole('radio', { name: 'Harbor' }).focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => shownBy(page)).toEqual(brandOf('app', 'orchard', 'Orchard'));
    expect(await app.getByRole('heading', { level: 1, name: 'Shipments' }).isVisible()).toBe(true);
  });

  it('has every brand loaded: a choice loads nothing again, and shows the brand on the screen that is open', async ({ expect }) => {
    const page = await open('parcel', '?theme=voltage', ['voltage', 'harbor', 'orchard']);
    await page.frameLocator('iframe:visible').getByRole('link', { name: 'Finance' }).click();
    await everyAppIsAt(page, 'Finance');
    await markFrames(page);
    for (const name of ['Harbor', 'Orchard']) {
      await page.getByRole('radio', { name }).check();
      expect((await shownBy(page)).at(-1)).toBe(`${ASSETS}app/${name.toLowerCase()}`);
      expect(await page.frameLocator('iframe:visible').getByRole('heading', { level: 1, name: 'Finance' }).isVisible()).toBe(true);
    }
    expect(await markedFrames(page)).toBe(brands.length);
  });

  it('shows the first brand for a name that is not a brand', async ({ expect }) => {
    const page = await open('support-desk', '?theme=nobody', ['harbor']);
    await expect.poll(() => shownBy(page)).toEqual(brandOf('demo', 'harbor', 'Harbor'));
    expect(await page.getByRole('radio', { name: 'Harbor' }).isChecked()).toBe(true);
  });
});

describe.each(['parcel', 'support-desk'])('the links to the %s app', (app) => {
  it('are on the project page, one for each brand, and its page offers the choice and the file of each', ({ expect }) => {
    const section = fs.readFileSync(path.join(PAGES, 'overview', 'examples', '1-try.md'), 'utf8');
    expect(linked(section, new RegExp(`href="/oss/confection/${PAGE_OF[app] ?? ''}\\?theme=([a-z]+)"`, 'gu'))).toEqual(brands.toSorted());
    expect(linked(markdownOf(app), /type="radio" name="confection-choice" value="([a-z]+)"/gu)).toEqual(brands.toSorted());
    expect(linked(markdownOf(app), /brands\/[a-z]+\.json" download="([a-z]+)\.json"/gu)).toEqual(brands.toSorted());
  });
});
