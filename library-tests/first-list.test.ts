// The first open list of a select is drawn at once, also on a machine without a graphics card (see engines.ts).
import { expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const select = `${readPrefix()}-select`;

it.each(ENGINE_NAMES)('draws the first open list of a select without a pause in %s', async (engine) => {
  const browser = await launch(engine);
  try {
    const page = await openLibraryPage(browser, `<div style="padding:40px"><${select} label="Team"></${select}></div>`);
    await registerLibrary(page, [select]);
    await page.evaluate(() => {
      const options = Array.from({ length: 30 }, (_, index) => ({ value: `t${index}`, label: `Team ${index}` }));
      Object.assign(document.querySelector('.hydrated') ?? {}, { options });
    });
    await page.getByRole('combobox').click();
    const frames = await page.evaluate(
      () =>
        new Promise<number>((done) => {
          let drawn = 0;
          const step = (): void => {
            drawn += 1;
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          setTimeout(() => done(drawn), 1000);
        }),
    );
    // About 60 frames a second on any machine; a pause draws one or two.
    expect(frames).toBeGreaterThan(20);
  } finally {
    await browser.close();
  }
});
