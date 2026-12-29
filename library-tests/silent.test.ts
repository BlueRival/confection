// The browsers of the tests make no sound, and what plays in them goes on as it does for a reader.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { serveMelody } from './sound.ts';

describe.each(ENGINE_NAMES)('a sound in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  const sound = <T>(read: (one: HTMLAudioElement) => T): Promise<T> => page.locator('audio').evaluate(read);

  beforeAll(async () => {
    browser = await launch(engine);
    page = await browser.newPage();
    await page.setContent(`<audio controls src="${await serveMelody(page, [262, 294, 330, 349])}"></audio><button>Play</button>`);
    await page.evaluate(() => {
      const one = document.querySelector('audio');
      let start = 0;
      document.querySelector('button')?.addEventListener('click', () => {
        start = performance.now();
        void one?.play();
      });
      one?.addEventListener('ended', () => (document.body.dataset['took'] = String(performance.now() - start)));
    });
    await page.locator('button').click();
  });
  afterAll(() => browser.close());

  it('plays on with its time, and not faster than the clock', async () => {
    // The property `ended` can be true a moment before the event that records the time.
    await expect.poll(() => page.evaluate(() => document.body.dataset['took'])).toBeDefined();
    const [length, took] = await page.evaluate(() => [document.querySelector('audio')?.duration ?? 0, Number(document.body.dataset['took']) / 1000]);
    expect(length).toBe(2);
    expect(took).toBeGreaterThan(1.8);
  });

  it('has the settings that the page gave it', async () => {
    const before = await sound((one) => [one.muted, one.volume]);
    const after = await sound((one) => Object.assign(one, { muted: true, volume: 0.5 }) && [one.muted, one.volume]);
    const again = await sound((one) => Object.assign(one, { muted: false }).muted);
    expect([before, after, again]).toEqual([[false, 1], [true, 0.5], false]);
  });

  it.runIf(engine !== 'chromium')('is muted by the browser, whatever the page sets', async () => {
    expect(await sound((one) => [one.muted, one.matches(':muted')])).toEqual([false, true]);
  });
});
