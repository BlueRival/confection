// The browsers the library is tested in, by the engine that draws the page: Chromium (Chrome and Edge), Firefox, and WebKit (Safari).
import { chromium, firefox, webkit } from 'playwright';
import type { Browser, LaunchOptions } from 'playwright';

const ENGINES = { chromium, firefox, webkit } as const;
export type Engine = keyof typeof ENGINES;
export const ENGINE_NAMES: readonly Engine[] = ['chromium', 'firefox', 'webkit'];

// Firefox warns in the console of a page that it will clear the cookies of a site that nobody clicks on. That is about the visit, not about the page,
// and a test fails on any warning, so the Firefox of the tests has that protection off. The browser is new for each run and visits nothing but the tests.
const PREFERENCES = { 'privacy.bounceTrackingProtection.mode': 0 };

/** Starts the browser of an engine. */
export const launch = (engine: Engine, options: LaunchOptions = {}): Promise<Browser> =>
  ENGINES[engine].launch(engine === 'firefox' ? { ...options, firefoxUserPrefs: PREFERENCES } : options);

// The engine that a run of the contact sheet is for. The config gives it to the tests.
declare module 'vitest' {
  interface ProvidedContext {
    engine: Engine;
  }
}
