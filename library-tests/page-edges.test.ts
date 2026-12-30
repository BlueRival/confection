// The header, the content and the footer of a page start on one line, at every width. Each of them sets its own side margin, so the test measures them
// together: in the application shell, with a band and a container in its header and its footer, and in a container beside the shell. The header of the
// shell stays at the top of the window while the page moves, or moves with the page when the shell says so.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const band = (slot: string, id: string): string =>
  `<div slot="${slot}" class="${prefix}-band ${prefix}-band--brand ${prefix}-band--tight"><div id="${id}" class="${prefix}-container">Service</div></div>`;
const PARTS = `${band('header', 'top')}<nav slot="nav">Menu</nav><div style="block-size: 2000px">Content</div>${band('footer', 'bottom')}`;

describe.each(ENGINE_NAMES)('a page in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(
      browser,
      `<${prefix}-app-shell>${PARTS}</${prefix}-app-shell><div id="beside" class="${prefix}-container">Content</div>`,
    );
    await registerLibrary(page, [`${prefix}-app-shell`]);
  });

  afterAll(() => browser.close());

  // The left edge of what is inside each part: its box and its side padding.
  const readEdges = (): Promise<number[]> =>
    page.evaluate((start) => {
      const body = document.querySelector(`${start}-app-shell`)?.shadowRoot?.querySelector(`.${start}-app-shell__body`);
      const boxes = [document.getElementById('top'), body, document.getElementById('bottom'), document.getElementById('beside')];
      return boxes.map((box) => (box ? box.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(box).paddingLeft) : -1));
    }, prefix);

  // Where the top of the header is in the window, after the page has moved down by 300 pixels.
  const headerTopAfterScroll = (header: string): Promise<number> =>
    page.evaluate(
      async ([start, value]) => {
        const shell = document.querySelector(`${start}-app-shell`);
        shell?.setAttribute('header', value);
        await new Promise((done) => requestAnimationFrame(done));
        window.scrollTo(0, 300);
        const top = Math.round(document.getElementById('top')?.getBoundingClientRect().top ?? Number.NaN);
        window.scrollTo(0, 0);
        return top;
      },
      [prefix, header] as const,
    );

  it('starts the menu beside the content', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const read = (): Promise<number> =>
      page.evaluate((start) => {
        const box = (part: string): DOMRect =>
          document.querySelector(`${start}-app-shell`)?.shadowRoot?.querySelector(`[part="${part}"]`)?.getBoundingClientRect() ?? new DOMRect();
        const nav = document.querySelector(`${start}-app-shell`)?.shadowRoot?.querySelector('[part="nav"]');
        const room = nav ? Number.parseFloat(getComputedStyle(nav).paddingTop) : Number.NaN;
        return Math.round(box('nav').top + room - box('main').top);
      }, prefix);
    // A size is reported to the component after a frame, so the test waits for the result.
    await expect.poll(read).toBe(0);
  });

  it('keeps the header at the top of the window while the page moves, and lets it move with the page when it is static', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const padding = await page.evaluate(() =>
      Number.parseFloat(getComputedStyle(document.getElementById('top')?.parentElement ?? document.body).paddingTop),
    );
    expect(await headerTopAfterScroll('fixed')).toBe(Math.round(padding));
    expect(await headerTopAfterScroll('static')).toBe(Math.round(padding) - 300);
  });

  it.each([
    { width: 400, edge: 16 },
    { width: 480, edge: 24 },
    { width: 800, edge: 32 },
    { width: 1640, edge: 132 },
  ])('puts the header, the content and the footer on one line at $width pixels', async ({ width, edge }) => {
    await page.setViewportSize({ width, height: 800 });
    expect(await readEdges()).toEqual([edge, edge, edge, edge]);
  });
});
