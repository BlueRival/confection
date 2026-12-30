// The header, the content and the footer of a page start on one line, at every width. Each of them sets its own side margin, so the test measures them
// together: a band with a container for each, and a menu beside the content. The header stays at the top of the window while the page moves, or moves with
// the page when it is not sticky.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const container = (id: string, content: string): string => `<div id="${id}" class="${prefix}-container">${content}</div>`;
const COLUMNS = `<div class="${prefix}-grid ${prefix}-grid--side-start ${prefix}-grid--side-fit"><${prefix}-side-navigation sticky></${prefix}-side-navigation><main style="block-size: 2000px">Content</main></div>`;
const PAGE = [
  `<header class="${prefix}-band ${prefix}-band--brand ${prefix}-band--tight ${prefix}-band--sticky">${container('top', 'Service')}</header>`,
  `<div class="${prefix}-band ${prefix}-band--canvas">${container('content', COLUMNS)}</div>`,
  `<footer class="${prefix}-band">${container('bottom', 'Service')}</footer>`,
].join('');

describe.each(ENGINE_NAMES)('a page in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, PAGE);
    await registerLibrary(page, [`${prefix}-side-navigation`]);
    await page
      .locator(`${prefix}-side-navigation.hydrated`)
      .evaluate((menu) => Object.assign(menu, { items: [{ label: 'Overview', href: '#overview' }] }));
  });

  afterAll(() => browser.close());

  // The left edge of what is inside each part: its box and its side padding.
  const readEdges = (): Promise<number[]> =>
    page.evaluate(() =>
      ['top', 'content', 'bottom'].map((id) => {
        const box = document.getElementById(id);
        return box ? box.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(box).paddingLeft) : -1;
      }),
    );

  // Where the top of the header is in the window, after the page has moved down by 300 pixels.
  const headerTopAfterScroll = (isSticky: boolean): Promise<number> =>
    page.evaluate(
      ([name, on]) => {
        const header = document.querySelector('header');
        header?.classList.toggle(name, on);
        window.scrollTo(0, 300);
        const top = Math.round(header?.getBoundingClientRect().top ?? Number.NaN);
        window.scrollTo(0, 0);
        header?.classList.add(name);
        return top;
      },
      [`${prefix}-band--sticky`, isSticky] as const,
    );

  it('starts the menu beside the content, and gives the menu only the width it needs', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const [menu, main, content] = await page.evaluate((tag) => {
      const list = document.querySelector(tag)?.shadowRoot?.querySelector('[part="navigation"]');
      return [list, document.querySelector('main'), document.getElementById('content')].map((one) => one?.getBoundingClientRect() ?? new DOMRect());
    }, `${prefix}-side-navigation`);
    expect(Math.round((menu?.top ?? 0) - (main?.top ?? 1))).toBe(0);
    expect(main?.left).toBeGreaterThan(menu?.right ?? 0);
    expect(main?.width).toBeGreaterThan((content?.width ?? 0) * 0.7);
  });

  it('keeps a sticky header at the top of the window while the page moves, and lets another one move with the page', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    expect([await headerTopAfterScroll(true), await headerTopAfterScroll(false)]).toEqual([0, -300]);
    await page.setViewportSize({ width: 400, height: 800 });
    expect(await headerTopAfterScroll(true)).toBe(-300);
  });

  it.each([
    { width: 400, edge: 16 },
    { width: 480, edge: 24 },
    { width: 800, edge: 32 },
    { width: 1640, edge: 132 },
  ])('puts the header, the content and the footer on one line at $width pixels', async ({ width, edge }) => {
    await page.setViewportSize({ width, height: 800 });
    expect(await readEdges()).toEqual([edge, edge, edge]);
  });
});
