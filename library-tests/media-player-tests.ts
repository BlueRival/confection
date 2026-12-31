// The tests of the media player, which media-player.<engine>.test.ts runs in each engine, with a real sound: it plays, shows captions, answers the keys, and fits each place and each width.
import type { Browser, Locator, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, expect, it } from 'vitest';
import { samples } from '../src/components/media/media-player/media-player.samples.ts';
import { launch } from './engines.ts';
import type { Engine } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';
import { serveMelody } from './sound.ts';

const PREFIX = readPrefix();
const TAG = `${PREFIX}-media-player`;
// A browser plays a sound in a video element as well, so the tests need no video file.
const NOTES = [262, 294, 330, 349, 392, 440, 494, 523, 494, 440, 392, 349];
const SETTINGS = { ...samples[0]?.settings, transcript: '' };

/** The tests of the media player in one engine. Each engine has a file of its own, so that no file takes 10 seconds on a CI machine. */
export const testMediaPlayer = (engine: Engine): void => {
  let browser: Browser;
  let page: Page;
  let player: Locator;
  // The address of the sound that the page answers.
  let sound = '';
  const part = (name: string): Locator => player.locator(`[part="${name}"]`);
  // The lightbox has a part with the same name.
  const stage = (): Locator => player.locator('[part="stage"][class*="media-player"]');
  const media = (): Promise<{ time: number; isPaused: boolean }> =>
    part('media').evaluate((one) =>
      one instanceof HTMLMediaElement ? { time: one.currentTime, isPaused: one.paused } : { time: -1, isPaused: true },
    );
  // What the media element does. A failure says it, because without it nobody can tell why a length does not come or why nothing plays.
  const does = (): Promise<string> =>
    part('media').evaluate((one) =>
      one instanceof HTMLMediaElement
        ? `time ${one.currentTime}, paused ${one.paused}, ready ${one.readyState}, network ${one.networkState}, length ${one.duration}, error ${one.error?.message ?? 'none'}, page ${document.visibilityState}`
        : 'no media element',
    );
  const lengthShown = async (): Promise<string> => `${await part('time').innerText()} (${await does()})`;
  // 'played' once the media element is past a time, and what the element does until then.
  const pastTime = (least: number) => async (): Promise<string> => ((await media()).time > least ? 'played' : does());
  const focused = (): Promise<string> =>
    page.evaluate(() => {
      let active = document.activeElement;
      while (active?.shadowRoot?.activeElement) {
        active = active.shadowRoot.activeElement;
      }
      return active?.getAttribute('part') ?? '';
    });
  const set = async (settings: object): Promise<void> => {
    await page.evaluate(
      ([tag, json]) => {
        document.body.innerHTML = `<${tag}></${tag}>`;
        Object.assign(document.body.firstElementChild ?? {}, JSON.parse(json ?? '{}'));
      },
      [TAG, JSON.stringify({ ...SETTINGS, src: sound, ...settings })],
    );
    await part('start-button').waitFor();
  };

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, `<${TAG}></${TAG}>`);
    sound = await serveMelody(page, NOTES);
    await registerLibrary(page, [TAG]);
    player = page.locator(TAG);
  });
  afterAll(() => browser.close());
  beforeEach(() => page.setViewportSize({ width: 1000, height: 700 }));

  it('plays when the reader presses the picture, moves the focus to the button that pauses, and pauses', async () => {
    await set({});
    await part('start-button').click();
    await expect.poll(pastTime(0.2)).toBe('played');
    expect([await focused(), await part('play-button').getAttribute('aria-label'), await part('start-button').count()]).toEqual([
      'play-button',
      'Pause',
      0,
    ]);
    await page.keyboard.press('Space');
    await expect.poll(async () => (await media()).isPaused).toBe(true);
    // A sound has no picture, so the poster stays.
    expect(await part('poster').isVisible()).toBe(true);
  });

  it('shows the captions of the time, and none after the key C', async () => {
    await set({});
    await expect.poll(lengthShown).toContain('0:06');
    await part('play-button').focus();
    await page.keyboard.press('5');
    await expect.poll(() => part('words').innerText()).toBe('Wind in the trees');
    await page.keyboard.press('c');
    await expect.poll(() => part('words').count()).toBe(0);
    await page.keyboard.press('c');
    await expect.poll(() => part('words').innerText()).toBe('Wind in the trees');
  });

  it('lets go of its file when it is taken off the page, and goes on at the same time when it comes back', async () => {
    await set({});
    await expect.poll(lengthShown).toContain('0:06');
    await part('play-button').focus();
    await page.keyboard.press('5');
    await expect.poll(pastTime(2)).toBe('played');
    const gone = await player.evaluate(async (host) => {
      const one = host.shadowRoot?.querySelector('[part="media"]');
      host.remove();
      await new Promise((done) => setTimeout(done, 100));
      const seen = one instanceof HTMLMediaElement ? [one.hasAttribute('src'), one.readyState] : [];
      document.body.append(host);
      return seen;
    });
    expect(gone).toEqual([false, 0]);
    await expect.poll(lengthShown).toContain('0:06');
    await expect.poll(pastTime(2)).toBe('played');
  });

  it('takes a key pressed in the stage, and none pressed in the playlist', async () => {
    await set({
      playlist: [
        { src: sound, heading: 'First' },
        { src: sound, heading: 'Second' },
      ],
    });
    await expect.poll(lengthShown).toContain('0:06');
    await part('item').first().focus();
    await page.keyboard.press('5');
    await part('play-button').focus();
    expect((await media()).time).toBe(0);
    await page.keyboard.press('5');
    await expect.poll(pastTime(2)).toBe('played');
  });

  it('goes to the chapter that the reader picks from the menu', async () => {
    await set({});
    await expect.poll(lengthShown).toContain('0:06');
    await part('chapters-menu').getByRole('button').click();
    await part('chapters-menu').getByRole('menuitemradio', { name: 'The top' }).click();
    await expect.poll(async () => (await media()).time).toBeGreaterThanOrEqual(4);
  });

  it.each([
    ['none', 1000, 0],
    ['simple', 1000, 2],
    ['simple', 320, 2],
    ['full', 1000, 6],
    ['full', 320, 6],
  ])('has every control of the set "%s" in reach in a window of %i px, and none over the picture', async (controls, width, least) => {
    await page.setViewportSize({ width, height: 700 });
    await set({ controls });
    const [frame, around] = [await part('frame').boundingBox(), await stage().boundingBox()];
    const shown = player.locator('[part="controls"] button:visible');
    const boxes = await Promise.all((await shown.all()).map((one) => one.boundingBox()));
    expect(boxes.length).toBeGreaterThanOrEqual(least);
    for (const box of boxes) {
      expect(box?.y).toBeGreaterThanOrEqual((frame?.y ?? 0) + (frame?.height ?? 0));
      expect(box?.x).toBeGreaterThanOrEqual(around?.x ?? 0);
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual((around?.x ?? 0) + (around?.width ?? 0));
    }
  });

  it('goes from one edge of the window to the other in the place "wide"', async () => {
    await set({ place: 'wide' });
    await page.addStyleTag({ content: `body { margin-inline: 200px }` });
    const box = await stage().boundingBox();
    await page.locator('style').evaluateAll((all) => all.at(-1)?.remove());
    expect([box?.x, box?.width]).toEqual([0, 1000]);
  });

  it('plays in a lightbox, whole in the window, and stops when it closes', async () => {
    await set({ place: 'lightbox' });
    await part('start-button').click();
    await expect.poll(pastTime(0.1)).toBe('played');
    const box = await stage().boundingBox();
    expect([(box?.y ?? -1) > 0, (box?.y ?? 0) + (box?.height ?? 999) < 700, (box?.width ?? 0) > 500]).toEqual([true, true, true]);
    await page.keyboard.press('Escape');
    await expect.poll(async () => (await media()).isPaused).toBe(true);
    await expect.poll(focused).toBe('start-button');
  });

  it('fills the screen when it plays in the place "full-screen", where the browser allows it', async () => {
    await set({ place: 'full-screen' });
    const canFill = await page.evaluate(() => document.fullscreenEnabled);
    await part('start-button').click();
    await expect.poll(pastTime(0.1)).toBe('played');
    if (canFill) {
      await expect.poll(() => part('full-screen-button').getAttribute('aria-label')).toBe('Exit full screen');
      await part('full-screen-button').click();
      await expect.poll(() => part('full-screen-button').getAttribute('aria-label')).toBe('Full screen');
    }
    expect((await media()).time).toBeGreaterThan(0.1);
  });
};
