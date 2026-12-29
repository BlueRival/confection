// An experiment for issue 507, not for main: how often a sound does not load in WebKit, in a player and in a bare element, from the page and from a server.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { samples } from '../src/components/media/media-player/media-player.samples.ts';
import { melody } from '../src/shared/sample-melody.ts';
import { launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const TAG = `${PREFIX}-media-player`;
const IN_PAGE = melody([262, 294, 330, 349, 392, 440, 494, 523, 494, 440, 392, 349]);
const FROM_SERVER = 'https://library.test/sound.wav';
const SETTINGS = { ...samples[0]?.settings, transcript: '' };
const WAIT = 10_000;
const TURNS = 250;
const LONG = 1_500_000;

interface Case {
  readonly name: string;
  readonly tag: string;
  readonly src: string;
}
const CASES: readonly Case[] = [
  { name: 'player, sound in the page', tag: TAG, src: IN_PAGE },
  { name: 'bare element, sound in the page', tag: 'audio', src: IN_PAGE },
  { name: 'player, sound from the server', tag: TAG, src: FROM_SERVER },
  { name: 'bare element, sound from the server', tag: 'audio', src: FROM_SERVER },
];

/** Puts one element on the page in place of the last one. A bare element that leaves lets go of its file, as the player does. */
const put = ([tag, json]: readonly string[]): void => {
  const last = document.querySelector('audio');
  last?.removeAttribute('src');
  last?.load();
  document.body.innerHTML = `<${tag ?? 'audio'} preload="metadata"></${tag ?? 'audio'}>`;
  Object.assign(document.body.firstElementChild ?? {}, JSON.parse(json ?? '{}'));
};

/** What the media element of the page does now. Nothing while there is none. */
const mediaNow = (): { isLoaded: boolean; does: string } => {
  const first = document.body.firstElementChild;
  const one = first instanceof HTMLMediaElement ? first : first?.shadowRoot?.querySelector('[part="media"]');
  return one instanceof HTMLMediaElement
    ? { isLoaded: one.readyState > 0, does: `ready ${one.readyState}, network ${one.networkState}, error ${one.error?.message ?? 'none'}` }
    : { isLoaded: false, does: 'no media element' };
};

describe('the load of a sound in webkit, again and again', () => {
  let browser: Browser;
  let page: Page;
  /** Gives nothing when the sound loads in time, and what the element does when not. */
  const load = async ({ tag, src }: Case): Promise<string | null> => {
    await page.evaluate(put, [tag, JSON.stringify(tag === 'audio' ? { src } : { ...SETTINGS, src })]);
    const end = Date.now() + WAIT;
    let now = await page.evaluate(mediaNow);
    while (!now.isLoaded && Date.now() < end) {
      now = await page.evaluate(mediaNow);
    }
    return now.isLoaded ? null : now.does;
  };

  beforeAll(async () => {
    browser = await launch('webkit');
    page = await openLibraryPage(browser, `<${TAG}></${TAG}>`);
    await page.route(FROM_SERVER, (route) =>
      route.fulfill({ contentType: 'audio/wav', body: Buffer.from(IN_PAGE.slice(IN_PAGE.indexOf(',') + 1), 'base64') }),
    );
    await registerLibrary(page, [TAG]);
  });
  afterAll(() => browser.close());

  it(
    'in each case in turn',
    async () => {
      const began = Date.now();
      const failures: string[] = [];
      const counts = new Map<string, number>();
      for (let turn = 1; turn <= TURNS; turn += 1) {
        for (const one of CASES) {
          const failure = await load(one);
          if (failure !== null) {
            counts.set(one.name, (counts.get(one.name) ?? 0) + 1);
            failures.push(`turn ${String(turn)} after ${String(Math.round((Date.now() - began) / 1000))} s, ${one.name}: ${failure}`);
          }
        }
      }
      const sums = CASES.map(({ name }) => `${name}: ${String(counts.get(name) ?? 0)} of ${String(TURNS)} did not load`).join('; ');
      expect.fail(`${sums}. The whole took ${String(Math.round((Date.now() - began) / 1000))} s. ${failures.join('; ')}`);
    },
    LONG,
  );
});
