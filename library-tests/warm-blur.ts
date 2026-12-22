// The setup of every set of tests that starts WebKit: it draws one blurred shadow, so the pause that blurred-shadow.ts describes falls here, once.
import { openBlurred } from './blurred-shadow.ts';
import { launch } from './engines.ts';

/** Draws a blurred shadow in WebKit and waits until the page draws its next frames. */
export default async function warmBlur(): Promise<void> {
  const browser = await launch('webkit');
  try {
    const page = await openBlurred(browser);
    await page.evaluate(
      () =>
        new Promise<void>((done) => {
          requestAnimationFrame(() => requestAnimationFrame(() => done()));
        }),
    );
  } finally {
    await browser.close();
  }
}
