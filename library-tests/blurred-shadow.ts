// WebKit on Linux without a graphics card draws with Mesa's software renderer. The first time it draws a blurred shadow under the mouse, it compiles the
// program that blurs, and on a busy CI machine that takes seconds. Until the program is ready the page draws no frames, so a test that waits for the page,
// such as a click on an option of an open list, runs out of time. Mesa keeps the compiled program on disk, so every browser started later draws at once.
// A shadow of two layers and one with rounded corners need programs of their own: on an idle machine they paused WebKit for about 0.5 s each after the
// first shadow had been drawn. warm-blur.ts pays the cost of every shape below once, in one browser, before the tests start theirs.
import type { Browser, Page } from 'playwright';

const ONE_LAYER = 'box-shadow:0 8px 20px 0 rgb(0 0 0 / 0.24)';
const TWO_LAYERS = 'box-shadow:0 1px 3px 0 rgb(0 0 0 / 0.12),0 8px 20px 0 rgb(0 0 0 / 0.24)';

/** The shapes of shadow that a config can give the list of a select: by its corners and its elevation. */
export const SHADOWS = [
  { shape: 'square corners and one layer', style: ONE_LAYER },
  { shape: 'square corners and two layers', style: TWO_LAYERS },
  { shape: 'small corners and one layer', style: `border-radius:8px;${ONE_LAYER}` },
  { shape: 'large corners and two layers', style: `border-radius:24px;overflow-y:auto;${TWO_LAYERS}` },
] as const;

// A page with one open popover that casts a blurred shadow, like the list of a select. Its rows are more than it has room for.
const pageWith = (style: string): string =>
  '<!doctype html><body style="margin:0;height:900px"><div id="blurred" popover="manual" style="inset:auto;top:100px;left:100px;width:300px;' +
  `height:200px;margin:0;${style}">${'A blurred shadow<br>'.repeat(30)}</div></body>`;

/** Opens a page in the browser and, with the mouse over it, shows a popover that casts a blurred shadow. */
export async function openBlurred(browser: Browser, style: string): Promise<Page> {
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  await page.setContent(pageWith(style));
  await page.mouse.move(300, 200);
  await page.evaluate(() => document.querySelector<HTMLElement>('#blurred')?.showPopover());
  return page;
}

/** Counts the frames the page draws in the given time. */
export const countFrames = (page: Page, milliseconds: number): Promise<number> =>
  page.evaluate(
    (time) =>
      new Promise<number>((done) => {
        let frames = 0;
        const end = performance.now() + time;
        const step = (): void => {
          frames += 1;
          if (performance.now() < end) {
            requestAnimationFrame(step);
          }
        };
        requestAnimationFrame(step);
        setTimeout(() => done(frames), time + 100);
      }),
    milliseconds,
  );
