// The browsers the library is tested in, by the engine that draws the page: Chromium (Chrome and Edge), Firefox, and WebKit (Safari).
import { chromium, firefox, webkit } from 'playwright';
import type { Browser, BrowserContextOptions, LaunchOptions } from 'playwright';
import { muteWhatPlays } from './silent.ts';

const ENGINES = { chromium, firefox, webkit } as const;
export type Engine = keyof typeof ENGINES;
export const ENGINE_NAMES: readonly Engine[] = ['chromium', 'firefox', 'webkit'];

// The tests are silent: Chromium has a setting for it, and in Firefox and WebKit what plays is muted. Firefox also plays at a volume of 0. The volume alone is
// not enough there: Firefox then still waits for the sound device, and on a busy machine a sound that "plays" stood still at 0 now and then.
// Firefox also warns in the console of a page that it will clear the cookies of a site that nobody clicks on. That is about the visit, not about the page,
// and a test fails on any warning, so the Firefox of the tests has that protection off. The browser is new for each run and visits nothing but the tests.
const PREFERENCES = { 'media.volume_scale': '0.0', 'privacy.bounceTrackingProtection.mode': 0 };

// WebKit on Linux paints through the graphics card. A CI machine has none and imitates one, and then WebKit compiles a program for each new thing it
// draws. The page stands still meanwhile: measured, up to 9 seconds at the first open list of a select on a busy machine, longer than a click may take.
// This setting of WebKit has it paint on the processor, where the same list never stood still for more than 0.1 seconds.
const PAINT_ON_THE_PROCESSOR = { WEBKIT_SKIA_ENABLE_CPU_RENDERING: '1' };

// For each sound, WebKit on Linux asks five kinds of sound output for a device. A CI machine has none, so all five fail before the sound plays on a silent
// output. This setting has it take the silent one at once. Other systems do not know the setting.
const PLAY_ON_THE_SILENT_OUTPUT = { GST_PLUGIN_FEATURE_RANK: 'fakeaudiosink:MAX' };

const optionsOf = (engine: Engine): LaunchOptions =>
  ({
    chromium: { args: ['--mute-audio'] },
    firefox: { firefoxUserPrefs: PREFERENCES },
    webkit: { env: { ...process.env, ...PAINT_ON_THE_PROCESSOR, ...PLAY_ON_THE_SILENT_OUTPUT } },
  })[engine];

/** Starts the browser of an engine, silent. */
export const launch = async (engine: Engine, options: LaunchOptions = {}): Promise<Browser> => {
  const browser = await ENGINES[engine].launch({ ...options, ...optionsOf(engine) });
  if (engine !== 'chromium') {
    // A page of its own opens in a new context as well.
    const open = browser.newContext.bind(browser);
    browser.newContext = async (settings?: BrowserContextOptions) => {
      const context = await open(settings);
      await context.addInitScript(muteWhatPlays);
      return context;
    };
  }
  return browser;
};

// The engine that a run of the contact sheet is for. The config gives it to the tests.
declare module 'vitest' {
  interface ProvidedContext {
    engine: Engine;
  }
}
