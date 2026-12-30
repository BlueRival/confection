// The widths of a container in each engine: the narrow one holds one card such as a sign-in, the text one holds a column to read, and both stand in the
// middle of a wide window and fill a small one.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, registerLibrary } from './open-library.ts';

const BODY = `<div id="frame" style="font: 16px/1.5 monospace">
  <div id="narrow" class="cf-container cf-container--narrow"><p>Sign in</p></div>
  <div id="text" class="cf-container cf-container--text"><p>Text</p></div>
  <div id="full" class="cf-container"><p>Full</p></div>
</div>`;

describe.each(ENGINE_NAMES)('the widths of a container in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  /** The content width of a container in characters, and the space at each of its sides, in a frame of this width. */
  const placeOf = (id: string, width: number) =>
    page.evaluate(
      ([name, size]) => {
        const frame = document.getElementById('frame');
        frame?.style.setProperty('width', `${size}px`);
        const one = document.getElementById(name)?.firstElementChild?.getBoundingClientRect();
        const outer = frame?.getBoundingClientRect();
        const ch = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) / 2;
        return {
          width: Math.round((one?.width ?? 0) / ch / 10) * 10,
          start: Math.round((one?.left ?? 0) - (outer?.left ?? 0)),
          end: Math.round((outer?.right ?? 0) - (one?.right ?? 0)),
        };
      },
      [id, width] as const,
    );

  it('keeps a narrow container and a text container narrower than a full one, in the middle of a wide window', async () => {
    const [narrow, text, full] = [await placeOf('narrow', 1400), await placeOf('text', 1400), await placeOf('full', 1400)];
    expect(narrow.width).toBeLessThan(text.width);
    expect(text.width).toBeLessThan(full.width);
    expect([narrow.start - narrow.end, text.start - text.end]).toEqual([0, 0]);
  });

  it('fills a small window, with the margin of the page at its sides', async () => {
    const [narrow, full] = [await placeOf('narrow', 320), await placeOf('full', 320)];
    expect([narrow.start, narrow.end]).toEqual([full.start, full.end]);
  });
});
