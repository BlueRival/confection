// WebKit on Linux without a graphics card draws with Mesa's software renderer. The first time it draws a blurred shadow under the mouse, it compiles the
// program that blurs, and on a CI machine that takes seconds. Until the program is ready the page draws no frames, so a test that waits for the page,
// such as a click on an option of an open list, runs out of time. Mesa keeps the compiled program on disk, so every browser started later draws at once.
// warm-blur.ts pays that cost once, in one browser, before the tests start theirs.
import type { Browser, Page } from 'playwright';

// A page with one open popover that casts a blurred shadow, like the list of a select.
const BLURRED =
  '<!doctype html><body style="margin:0;height:900px"><div id="blurred" popover="manual" style="inset:auto;top:100px;left:100px;width:300px;' +
  'height:200px;margin:0;box-shadow:0 8px 20px 0 rgb(0 0 0 / 0.24)">A blurred shadow</div></body>';

/** Opens a page in the browser and, with the mouse over it, shows a popover that casts a blurred shadow. */
export async function openBlurred(browser: Browser): Promise<Page> {
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  await page.setContent(BLURRED);
  await page.mouse.move(400, 300);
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
