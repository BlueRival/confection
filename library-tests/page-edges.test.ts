// The header, the content and the footer of a page start on one line, at every width. Each of them sets its own side margin, so the test measures them
// together: in the application shell, and in a page that an application arranges itself with the container.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();

describe.each(ENGINE_NAMES)('a page in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    const parts = `<${prefix}-app-header slot="header" service-name="Service"></${prefix}-app-header><nav slot="nav">Menu</nav><div style="block-size: 600px">Content</div><${prefix}-app-footer slot="footer" copyright="Copyright"></${prefix}-app-footer>`;
    page = await openLibraryPage(browser, `<${prefix}-app-shell>${parts}</${prefix}-app-shell><div class="${prefix}-container">Content</div>`);
    await registerLibrary(page, [`${prefix}-app-shell`, `${prefix}-app-header`, `${prefix}-app-footer`]);
  });

  afterAll(() => browser.close());

  // The left edge of what is inside each part: its box and its side padding.
  const readEdges = (): Promise<number[]> =>
    page.evaluate((start) => {
      const inside = (element: string, part: string): Element | null | undefined =>
        document.querySelector(`${start}-${element}`)?.shadowRoot?.querySelector(`.${start}-${element}__${part}`);
      const boxes = [
        inside('app-header', 'inner'),
        inside('app-shell', 'body'),
        inside('app-footer', 'inner'),
        document.querySelector(`.${start}-container`),
      ];
      return boxes.map((box) => (box ? box.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(box).paddingLeft) : -1));
    }, prefix);

  it('starts the menu beside the content, and has the same space above and below the name in a header without navigation', async () => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const read = (): Promise<number[]> =>
      page.evaluate((start) => {
        const box = (element: string, part: string): DOMRect =>
          document.querySelector(`${start}-${element}`)?.shadowRoot?.querySelector(`[part="${part}"]`)?.getBoundingClientRect() ?? new DOMRect();
        const nav = document.querySelector(`${start}-app-shell`)?.shadowRoot?.querySelector('[part="nav"]');
        const room = nav ? Number.parseFloat(getComputedStyle(nav).paddingTop) : Number.NaN;
        const [bar, name] = [box('app-header', 'bar'), box('app-header', 'identity')];
        return [box('app-shell', 'nav').top + room - box('app-shell', 'main').top, name.top - bar.top - (bar.bottom - name.bottom)].map(Math.round);
      }, prefix);
    // A size is reported to the component after a frame, so the test waits for the result.
    await expect.poll(read).toEqual([0, 0]);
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
