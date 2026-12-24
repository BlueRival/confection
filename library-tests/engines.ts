// The browsers the library is tested in, by the engine that draws the page: Chromium (Chrome and Edge), Firefox, and WebKit (Safari).
import { chromium, firefox, webkit } from 'playwright';
import type { Browser, LaunchOptions } from 'playwright';

const ENGINES = { chromium, firefox, webkit } as const;
export type Engine = keyof typeof ENGINES;
export const ENGINE_NAMES: readonly Engine[] = ['chromium', 'firefox', 'webkit'];

// Firefox warns in the console of a page that it will clear the cookies of a site that nobody clicks on. That is about the visit, not about the page,
// and a test fails on any warning, so the Firefox of the tests has that protection off. The browser is new for each run and visits nothing but the tests.
const PREFERENCES = { 'privacy.bounceTrackingProtection.mode': 0 };

// WebKit on Linux paints through the graphics card. A CI machine has none and imitates one, and then WebKit compiles a program for each new thing it
// draws. The page stands still meanwhile: measured, up to 9 seconds at the first open list of a select on a busy machine, longer than a click may take.
// This setting of WebKit has it paint on the processor, where the same list never stood still for more than 0.1 seconds.
const PAINT_ON_THE_PROCESSOR = { WEBKIT_SKIA_ENABLE_CPU_RENDERING: '1' };

const optionsOf = (engine: Engine): LaunchOptions =>
  ({ chromium: {}, firefox: { firefoxUserPrefs: PREFERENCES }, webkit: { env: { ...process.env, ...PAINT_ON_THE_PROCESSOR } } })[engine];

/** Starts the browser of an engine. */
export const launch = (engine: Engine, options: LaunchOptions = {}): Promise<Browser> => ENGINES[engine].launch({ ...options, ...optionsOf(engine) });

// The engine that a run of the contact sheet is for. The config gives it to the tests.
declare module 'vitest' {
  interface ProvidedContext {
    engine: Engine;
  }
}
