// An experiment for issue 507, not for main: how often a player does not start to play in WebKit, in each place, and what its media element does then.
import type { Browser, Locator, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { samples } from '../src/components/media/media-player/media-player.samples.ts';
import { melody } from '../src/shared/sample-melody.ts';
import { launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const TAG = `${PREFIX}-media-player`;
const SOUND = melody([262, 294, 330, 349, 392, 440, 494, 523, 494, 440, 392, 349]);
const SETTINGS = { ...samples[0]?.settings, src: SOUND, transcript: '' };
const WAIT = 10_000;
const LONG = 1_500_000;

/** Notes in the page what became of each call of play. */
const notePlays = (): void => {
  const media = HTMLMediaElement.prototype;
  const start: (this: HTMLMediaElement) => Promise<void> = Object.getOwnPropertyDescriptor(media, 'play')?.value;
  const notes: string[] = [];
  Object.assign(window, { playNotes: notes });
  media.play = function play(this: HTMLMediaElement): Promise<void> {
    const at = notes.push('asked') - 1;
    const answer = start.call(this);
    answer.then(
      () => (notes[at] = 'played'),
      (error: Error) => (notes[at] = `refused, ${error.name}: ${error.message}`),
    );
    return answer;
  };
};

/** What the media element and the page do now. */
const stateOf = (one: Element): string => {
  const notes = 'playNotes' in window && Array.isArray(window.playNotes) ? window.playNotes.splice(0).join(' | ') : 'none';
  const element =
    one instanceof HTMLMediaElement
      ? `time ${one.currentTime}, paused ${one.paused}, ready ${one.readyState}, network ${one.networkState}, error ${one.error?.message ?? 'none'}`
      : 'no media element';
  return `${element}, play: ${notes}, full ${document.fullscreenElement?.tagName ?? 'none'}, page ${document.visibilityState}, focus ${document.hasFocus()}`;
};

describe('the start of a player in webkit, again and again', () => {
  let browser: Browser;
  let page: Page;
  let player: Locator;
  const part = (name: string): Locator => player.locator(`[part="${name}"]`);
  const set = async (place: string): Promise<void> => {
    await page.evaluate(
      ([tag, json]) => {
        document.body.innerHTML = `<${tag}></${tag}>`;
        Object.assign(document.body.firstElementChild ?? {}, JSON.parse(json ?? '{}'));
      },
      [TAG, JSON.stringify({ ...SETTINGS, place })],
    );
    await part('start-button').waitFor();
  };
  const leaveFull = (): Promise<void> =>
    page.evaluate(async () => {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    });
  /** Starts a player in a place. Gives nothing when it plays in time, and what the element does when not. */
  const start = async (place: string): Promise<string | null> => {
    await set(place);
    await part('start-button').click();
    const end = Date.now() + WAIT;
    let time = 0;
    while (time <= 0.1 && Date.now() < end) {
      time = await part('media').evaluate((one) => (one instanceof HTMLMediaElement ? one.currentTime : -1));
    }
    const state = await part('media').evaluate(stateOf);
    if (place === 'lightbox') {
      await page.keyboard.press('Escape');
    }
    await leaveFull();
    return time > 0.1 ? null : state;
  };
  const repeat = async (places: readonly string[], times: number): Promise<string> => {
    const failures: string[] = [];
    for (let turn = 1; turn <= times; turn += 1) {
      for (const place of places) {
        const failure = await start(place);
        if (failure !== null) {
          failures.push(`${String(turn)} ${place}: ${failure}`);
        }
      }
    }
    return `${places.join(' then ')}: ${String(failures.length)} of ${String(times * places.length)} did not start; ${failures.join('; ')}`;
  };

  beforeAll(async () => {
    browser = await launch('webkit');
    page = await openLibraryPage(browser, `<${TAG}></${TAG}>`);
    await registerLibrary(page, [TAG]);
    await page.evaluate(notePlays);
    await page.setViewportSize({ width: 1000, height: 700 });
    player = page.locator(TAG);
  });
  afterAll(() => browser.close());

  it('in the place text', async () => expect.fail(await repeat(['text'], 300)), LONG);
  it('in the place full-screen', async () => expect.fail(await repeat(['full-screen'], 300)), LONG);
  it('in a lightbox and then in the place full-screen', async () => expect.fail(await repeat(['lightbox', 'full-screen'], 150)), LONG);
});
