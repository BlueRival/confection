// An experiment for #482, never merged: how often a sound does not load in WebKit after a player that played was taken off the page.
import type { Page } from 'playwright';
import { expect, it } from 'vitest';
import { melody } from '../src/shared/sample-melody.ts';
import { launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-media-player`;
const SOUND = melody([262, 294, 330, 349, 392, 440, 494, 523, 494, 440, 392, 349]);
const ROUNDS = Number(process.env['ROUNDS'] ?? 250);

const round = (page: Page): Promise<string> =>
  page.evaluate(
    async ([tag = '', src = '']) => {
      document.body.innerHTML = `<${tag}></${tag}>`;
      const host = document.body.firstElementChild;
      Object.assign(host ?? {}, { src });
      const media = (): HTMLMediaElement | null => host?.shadowRoot?.querySelector<HTMLMediaElement>('[part="media"]') ?? null;
      const until = async (test: (one: HTMLMediaElement) => boolean): Promise<boolean> => {
        const end = performance.now() + 10_000;
        for (;;) {
          const one = media();
          if (one && test(one)) {
            return true;
          }
          if (performance.now() > end) {
            return false;
          }
          await new Promise((done) => setTimeout(done, 10));
        }
      };
      if (!(await until((one) => one.readyState > 0))) {
        return `not loaded: ready ${media()?.readyState}, network ${media()?.networkState}`;
      }
      await media()?.play();
      return (await until((one) => one.currentTime > 0.05)) ? '' : 'stands still';
    },
    [TAG, SOUND],
  );

it.each(['kept', 'let go'])('the file is %s', { timeout: 900_000 }, async (way) => {
  const browser = await launch('webkit');
  const run = async (): Promise<string[]> => {
    const page = await openLibraryPage(browser, `<${TAG}></${TAG}>`);
    if (way === 'kept') {
      // An element that says it is on the page keeps its file, as before the change.
      await page.evaluate(() => Object.defineProperty(HTMLMediaElement.prototype, 'isConnected', { get: () => true }));
    }
    await registerLibrary(page, [TAG]);
    const faults: string[] = [];
    for (let index = 0; index < ROUNDS; index += 1) {
      const fault = await round(page);
      if (fault) {
        faults.push(`${index}: ${fault}`);
      }
    }
    return faults;
  };
  const faults = (await Promise.all([run(), run()])).flat();
  await browser.close();
  expect(`${way}: ${faults.length} of ${2 * ROUNDS} failed; ${faults.slice(0, 8).join('; ')}`).toBe('the result');
});
