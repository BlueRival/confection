// The setup of every set of tests that starts WebKit: it draws each shape of blurred shadow, so the pauses that blurred-shadow.ts describes fall here, once.
import { openBlurred, SHADOWS } from './blurred-shadow.ts';
import { launch } from './engines.ts';

/** Draws each blurred shadow in WebKit, one after the other, and waits until its page draws its next frames. */
export default async function warmBlur(): Promise<void> {
  const browser = await launch('webkit');
  try {
    for (const { style } of SHADOWS) {
      const page = await openBlurred(browser, style);
      await page.evaluate(
        () =>
          new Promise<void>((done) => {
            requestAnimationFrame(() => requestAnimationFrame(() => done()));
          }),
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
