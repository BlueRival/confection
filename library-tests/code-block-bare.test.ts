// The bare code block in each engine, in a narrow box: the copy button lies over the corner, and no text stays under it for good.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const BLOCK = `${readPrefix()}-code-block`;
const block = (id: string, code: string, more = ''): string => `<${BLOCK} id="${id}" bare ${more}>${code}</${BLOCK}>`;
// One line that nearly fills the box, one that is far wider, one that is short, and one without the button.
const ALL = block('near', 'x'.repeat(24)) + block('long', 'y'.repeat(80)) + block('short', 'npm ci') + block('alone', 'npm ci', 'no-copy');
const BODY = `<div style="width: 260px">${ALL}</div><div data-theme="dark" style="width: 260px">${block('dark', 'npm ci')}</div>`;

describe.each(ENGINE_NAMES)('a bare code block in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [BLOCK, `${readPrefix()}-button`]);
  });
  afterAll(() => browser.close());

  /** Where the end of the text is and where the button starts, after the code is scrolled to its end. */
  const atTheEnd = (id: string) =>
    page.locator(`#${id}`).evaluate((host) => {
      const part = (name: string) => host.shadowRoot?.querySelector(`[part="${name}"]`);
      const pre = part('pre');
      pre?.scrollTo({ left: pre.scrollWidth });
      const text = document.createRange();
      text.selectNodeContents(part('code') ?? host);
      return {
        text: text.getBoundingClientRect().right,
        button: part('copy')?.getBoundingClientRect().left ?? 0,
        scrolls: (pre?.scrollLeft ?? 0) > 0,
      };
    });

  it.each([
    ['near', true],
    ['long', true],
    ['short', false],
  ])('leaves the end of its line clear of the button: %s', async (id, scrolls) => {
    const end = await atTheEnd(id);
    expect(end.text).toBeLessThanOrEqual(end.button);
    expect(end.scrolls).toBe(scrolls);
  });

  it('has its button level with the first line', async () => {
    const [line, button] = await page.locator('#short').evaluate((host) =>
      ['code', 'copy'].map((name) => {
        const box = host.shadowRoot?.querySelector(`[part="${name}"]`)?.getBoundingClientRect();
        return ((box?.top ?? 0) + (box?.bottom ?? 0)) / 2;
      }),
    );
    expect(Math.abs((line ?? 0) - (button ?? 0))).toBeLessThanOrEqual(1);
  });

  it('has no frame and no header, and its button has a surface of its own in light and dark', async () => {
    const looks = await page.locator(BLOCK).evaluateAll((hosts) =>
      hosts.map((host) => {
        const root = host.shadowRoot;
        const base = getComputedStyle(root?.querySelector('[part="base"]') ?? host);
        const copy = root?.querySelector('[part="copy"]');
        return { frame: base.borderTopColor, button: copy ? getComputedStyle(copy).backgroundColor : 'none', block: base.backgroundColor };
      }),
    );
    expect(looks.map(({ frame }) => frame)).toEqual(looks.map(() => 'rgba(0, 0, 0, 0)'));
    expect(looks[3]?.button).toBe('none');
    for (const { button, block: surface } of looks.filter((_, index) => index !== 3)) {
      expect(button).toMatch(/^rgb\(/u);
      expect(button).not.toBe(surface);
    }
    expect(looks[4]?.button).not.toBe(looks[0]?.button);
  });
});
