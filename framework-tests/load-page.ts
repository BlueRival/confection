// Loads one page of the contact sheet in a browser and reports what happened: every error of any kind, and what each thing on the sheet came to.
// The page has an address of its own that no server answers: each request is answered here, from the folder of the page or from the built library.
import fs from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { errors as playwrightErrors } from 'playwright';
import type { Browser, BrowserContext, BrowserContextOptions, Page, Route } from 'playwright';
import { z } from 'zod';
import { PACKAGE_PATH } from './pages.ts';
import { atOnce, inTime, pagesAtOnce } from './at-once.ts';
import { readShow } from './show.ts';
import { ENGINE_NAMES } from '../library-tests/engines.ts';
import { SAMPLES_OUT_OF_ROOM } from './room.ts';
import { textsBelowContrast } from './contrast.ts';
import { contrastMath } from './contrast-math.ts';
import { brokenSentences } from './broken-sentences.ts';
import { wordsReadAsOne } from './joined-words.ts';
import { arrowsNotTurned } from './arrows.ts';
import { slotsWithWrongWidth } from './container-width.ts';
import { drawingSchema, readDrawings } from './drawing.ts';

const ORIGIN = 'http://localhost';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

/** The settings of one sample: of its own component, and of the components inside it by name. */
export interface SampleSettings {
  readonly settings: Readonly<Record<string, unknown>>;
  readonly inner: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
}

/** What a page came to. Each list names the things that failed, so an empty list is a pass. */
export const pageReportSchema = z.object({
  errors: z.array(z.string()),
  counts: z.object({ token: z.number(), component: z.number(), class: z.number(), sample: z.number() }),
  tokensWithNoValue: z.array(z.string()),
  componentsNotDefined: z.array(z.string()),
  componentsNotRendered: z.array(z.string()),
  classesWithNoBox: z.array(z.string()),
  samplesThatDrawNothing: z.array(z.string()),
  samplesThatLeaveTheirRoom: z.array(z.string()),
  settingsNotSet: z.array(z.string()),
  modals: z.array(z.string()),
  modalsNotShown: z.array(z.string()),
  textsChecked: z.number(),
  textsBelowContrast: z.array(z.string()),
  brokenSentences: z.array(z.string()),
  wordsReadAsOne: z.array(z.string()),
  /** How many slots were asked for the width around them, and the ones that see another width. */
  slotWidths: z.object({ asked: z.number(), wrong: z.array(z.string()) }),
  /** How many arrows to the left or right were read, and the ones that point the same way when the page is written right to left. */
  arrows: z.object({ checked: z.number(), notTurned: z.array(z.string()) }),
  /** Every sample as this page draws it. Not read in the dark theme, which changes colors only. */
  drawings: z.array(drawingSchema).readonly(),
  /** The background color of the page, which says which theme it shows. */
  background: z.string(),
});
export type PageReport = z.infer<typeof pageReportSchema>;

const contrastSchema = z.object({ checked: z.number(), below: z.array(z.string()) });
// The check of contrast and the rule it applies, sent into the page as one expression, because a function sent to a page cannot carry another.
const MEASURE_CONTRAST = `(${textsBelowContrast.toString()})((${contrastMath.toString()})())`;

/** The folders a page is answered from: its own, the built library, and the one of a brand, whose files stand in for those of the library. */
export interface PageFolders {
  readonly page: string;
  readonly dist: string;
  readonly brand?: string;
}

// The file of this name in a folder, or null when the name leaves the folder or there is no such file.
function fileIn(folder: string, name: string): string | null {
  const base = fs.realpathSync(folder);
  const file = path.resolve(base, name);
  return file.startsWith(base + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
}

// The file that an address names, or null when there is none.
function fileOrNull(address: string, at: PageFolders): string | null {
  const name = decodeURIComponent(new URL(address).pathname);
  if (!name.startsWith(`${PACKAGE_PATH}/`)) {
    return fileIn(at.page, name === '/' ? 'index.html' : name.slice(1));
  }
  const inLibrary = name.slice(PACKAGE_PATH.length + 1);
  return (at.brand === undefined ? null : fileIn(at.brand, inLibrary)) ?? fileIn(at.dist, inLibrary);
}

// A request that this handler leaves unanswered would hold the page's load event forever, so a fault in reading the file is answered too, and
// goes on the list of errors of the page.
const answer =
  (at: PageFolders, errors: string[]) =>
  async (route: Route): Promise<void> => {
    const address = route.request().url();
    try {
      const file = fileOrNull(address, at);
      if (file === null) {
        return await route.fulfill({ status: 404, body: 'Not found' });
      }
      return await route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] ?? 'application/octet-stream', body: fs.readFileSync(file) });
    } catch (error) {
      errors.push(`no answer for ${address}: ${error instanceof Error ? error.message : String(error)}`);
      return route.fulfill({ status: 500, body: 'The test could not answer this request' });
    }
  };

// Every error a page can have: an exception, a message of the console that is an error or a warning, a request that failed, an answer that is an error.
function collectErrors(page: Page, errors: string[]): void {
  page.on('pageerror', (error) => errors.push(`exception: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      errors.push(`console ${message.type()}: ${message.text()}`);
    }
  });
  page.on('requestfailed', (request) => errors.push(`request failed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) {
      errors.push(`status ${response.status()}: ${response.url()}`);
    }
  });
}

// The requests a page has made that have not finished yet.
function openRequests(page: Page): ReadonlySet<string> {
  const open = new Set<string>();
  page.on('request', (request) => open.add(request.url()));
  page.on('requestfinished', (request) => open.delete(request.url()));
  page.on('requestfailed', (request) => open.delete(request.url()));
  return open;
}

// Runs in the page, after its script has run. Resolves when every component on the sheet that is defined has rendered, which each marks with a
// class on itself, and the fonts are there.
async function drawn(): Promise<void> {
  const components = [...document.querySelectorAll<HTMLElement>('[data-sheet="component"], [data-sheet="sample"] *')].filter(
    (one) => customElements.get(one.localName) !== undefined,
  );
  const pending = (): boolean => components.some((one) => !one.classList.contains('hydrated'));
  if (pending()) {
    await new Promise<void>((resolve) => {
      const observer = new MutationObserver(() => {
        if (pending()) {
          return;
        }
        observer.disconnect();
        resolve();
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });
    });
  }
  await document.fonts.ready;
}

// Runs in the page once it is drawn, and reads the sheet.
function readPage(samples: readonly SampleSettings[]): unknown {
  const all = (kind: string): HTMLElement[] => [...document.querySelectorAll<HTMLElement>(`[data-sheet="${kind}"]`)];
  const defined = (one: HTMLElement): boolean => customElements.get(one.localName) !== undefined;
  // Every component on the page: the ones of the sheet, and the ones in the samples, which may be inside one another.
  const components = (): HTMLElement[] =>
    [...document.querySelectorAll<HTMLElement>('[data-sheet="component"], [data-sheet="sample"] *')].filter((one) => one.localName.includes('-'));
  // An element that takes room, wherever it is: one that is kept off the page until it has the focus still counts.
  const hasSize = (one: Element): boolean => one.getBoundingClientRect().width > 0 && one.getBoundingClientRect().height > 0;
  // Every element inside one, with what each component draws inside itself.
  const within = (top: Element): Element[] => {
    const found: Element[] = [];
    const left: (Element | ShadowRoot)[] = [top];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const below = [...at.querySelectorAll('*')];
      found.push(...below);
      left.push(...below.flatMap((one) => (one.shadowRoot === null ? [] : [one.shadowRoot])));
    }
    return found;
  };
  const hasBox = (one: HTMLElement): boolean =>
    one.getClientRects().length > 0 || getComputedStyle(one).display === 'none' || getComputedStyle(one).display === 'contents';
  return {
    counts: { token: all('token').length, component: all('component').length, class: all('class').length, sample: all('sample').length },
    tokensWithNoValue: all('token')
      .filter((one) => getComputedStyle(one).getPropertyValue('--applied').trim() === '')
      .map((one) => one.textContent ?? ''),
    componentsNotDefined: components()
      .filter((one) => !defined(one))
      .map((one) => one.localName),
    componentsNotRendered: components()
      .filter((one) => defined(one) && !one.classList.contains('hydrated'))
      .map((one) => one.localName),
    classesWithNoBox: all('class')
      .filter((one) => !hasBox(one))
      .map((one) => one.className),
    // The settings of each sample that its component does not hold: the section of a sample holds its component first, and a component inside is
    // found by its attribute data-inner.
    settingsNotSet: all('sample').flatMap((section, index) =>
      [['', samples[index]?.settings ?? {}] as const, ...Object.entries(samples[index]?.inner ?? {})].flatMap(([inner, settings]) => {
        const component = inner === '' ? section.firstElementChild : section.querySelector(`[data-inner="${inner}"]`);
        return Object.entries(settings)
          .filter(([name, value]) => JSON.stringify(Object(component)[name]) !== JSON.stringify(value))
          .map(([name]) => `${section.title}: ${inner === '' ? '' : `${inner}: `}${name}`);
      }),
    ),
    samplesThatDrawNothing: all('sample')
      .filter((one) => !within(one).some(hasSize))
      .map((one) => one.title),
  };
}

/** One step with the modal windows of the samples: which components have one, by place, and which of them is to show it. */
interface ModalStep {
  /** The settings of every sample, given only for the first answer, which searches the page. */
  readonly samples: readonly SampleSettings[];
  readonly hosts: readonly number[];
  readonly shown: number | null;
  /** The settings that open the window of the component at the place `shown`. */
  readonly opens: Readonly<Record<string, unknown>>;
  /**
   * What the step does: `open` gives the component at the place `shown` the settings that open its window, `opened` tells whether that window is
   * there, `close` closes every other window, and `read` tells whether the page is in the state asked for.
   */
  readonly act: 'open' | 'opened' | 'close' | 'read';
}
interface ModalState {
  readonly places: number[];
  /** For each place, the settings that open its window. */
  readonly opens: Readonly<Record<string, unknown>>[];
  /** The name of the sample of each place. */
  readonly titles: string[];
  readonly shown: boolean;
}

// Runs in the page. The components of the samples at the places `hosts` each show a modal window, which a component inside them may draw. The one
// at the place `shown` is to show its window and every other is to have none. To close a window it is cancelled, the way the Escape key does; to
// open one, its component gets the settings of its sample again. The answer is null until the page is in the state that the step asks for. With
// no `hosts` nothing changes, and the answer tells which places show a modal window.
function modalStep(to: ModalStep): ModalState | null {
  const modalIn = (host: HTMLElement | undefined): HTMLDialogElement | null => {
    const left: (ShadowRoot | null)[] = [host?.shadowRoot ?? null];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const modal = at?.querySelector<HTMLDialogElement>('dialog:modal') ?? null;
      if (modal !== null) {
        return modal;
      }
      left.push(...[...(at?.querySelectorAll('*') ?? [])].flatMap((one) => (one.shadowRoot === null ? [] : [one.shadowRoot])));
    }
    return null;
  };
  // The whole page is searched once, for the first answer, which marks each component that shows a modal window. Later steps read the marks.
  const MARK = 'data-sheet-modal';
  if (to.hosts.length === 0) {
    const open = [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"] *')].filter(
      (one) => one.shadowRoot !== null && modalIn(one) !== null,
    );
    open.forEach((one) => one.setAttribute(MARK, ''));
  }
  const holders = [...document.querySelectorAll<HTMLElement>(`[${MARK}]`)];
  const sectionOf = (holder: HTMLElement | undefined): HTMLElement | null => holder?.closest<HTMLElement>('[data-sheet="sample"]') ?? null;
  // The settings a component has in its sample. One that the HTML of the sample opens by an attribute is opened by its setting `open`.
  const settingsOf = (holder: HTMLElement): Readonly<Record<string, unknown>> => {
    const section = sectionOf(holder);
    const sample = to.samples[[...document.querySelectorAll('[data-sheet="sample"]')].indexOf(Object(section))];
    if (section?.firstElementChild === holder && Object.keys(sample?.settings ?? {}).length > 0) {
      return sample?.settings ?? {};
    }
    return sample?.inner[holder.dataset['inner'] ?? ''] ?? { open: true };
  };
  const cancel = (modal: HTMLDialogElement | null): void => {
    if (modal?.dispatchEvent(new Event('cancel', { cancelable: true })) === true) {
      modal.close();
    }
  };
  const others = to.hosts.filter((place) => place !== to.shown);
  if (to.act === 'open' && to.shown !== null) {
    Object.assign(holders[to.shown] ?? {}, to.opens);
  }
  if (to.act === 'close') {
    others.forEach((place) => cancel(modalIn(holders[place])));
  }
  if (to.shown !== null && modalIn(holders[to.shown]) === null) {
    return null;
  }
  if (to.act !== 'opened' && others.some((place) => modalIn(holders[place]) !== null)) {
    return null;
  }
  const box = to.shown === null ? null : (modalIn(holders[to.shown])?.getBoundingClientRect() ?? null);
  return {
    places: holders.map((_holder, place) => place),
    opens: to.hosts.length === 0 ? holders.map(settingsOf) : [],
    titles: holders.map((holder) => sectionOf(holder)?.title ?? ''),
    shown: box !== null && box.width > 0 && box.height > 0 && box.top >= 0 && box.left >= 0 && box.bottom <= innerHeight && box.right <= innerWidth,
  };
}

// Tells which samples show a modal window when the page has loaded, and closes those windows. Where the page is the one that shows each of them
// alone, it opens each in turn and tells which ones were not drawn inside the window of the browser. A window that does not open or close is a
// step that hangs, and Playwright's own limit ends the wait.
// A browser works through the whole page when its first modal window opens and when its last one closes, which takes about a tenth of a second
// on a page of this size. So the next window opens before the one before it closes, and the page has no modal window only once, at the end.
async function showModals(page: Page, at: PageToLoad): Promise<Pick<PageReport, 'modals' | 'modalsNotShown'>> {
  const set = async (step: Omit<ModalStep, 'act'>): Promise<ModalState> => {
    const doing = (act: ModalStep['act']): ModalStep => ({ ...step, act });
    if (step.shown !== null) {
      await page.evaluate(modalStep, doing('open'));
      await page.waitForFunction(modalStep, doing('opened'));
    }
    if (step.hosts.length > 0) {
      await page.evaluate(modalStep, doing('close'));
    }
    return Object(await (await page.waitForFunction(modalStep, doing('read'))).jsonValue());
  };
  const { places, opens, titles } = await set({ samples: at.samples, hosts: [], shown: null, opens: {} });
  const modalsNotShown: string[] = [];
  for (const place of at.alone ? places : []) {
    const state = await set({ samples: [], hosts: places, shown: place, opens: opens[place] ?? {} });
    if (!state.shown) {
      modalsNotShown.push(titles[place] ?? '');
    }
  }
  await set({ samples: [], hosts: places, shown: null, opens: {} });
  return { modals: titles, modalsNotShown };
}

// Whether every sample came to be inside its room. The page gives a sample its room after each time one of its components draws, so the wait
// ends when the last one has. A sample that never fits is a step that hangs, and Playwright's own limit ends the wait.
async function hasRooms(page: Page): Promise<boolean> {
  try {
    await page.waitForFunction(`${SAMPLES_OUT_OF_ROOM}.length === 0`);
    return true;
  } catch (error) {
    if (error instanceof playwrightErrors.TimeoutError) {
      return false;
    }
    throw error;
  }
}

// Brings each sample into view in turn, for a person who watches.
async function walk(page: Page): Promise<void> {
  const samples = page.locator('[data-sheet="sample"]');
  const count = await samples.count();
  for (let index = 0; index < count; index += 1) {
    await samples.nth(index).scrollIntoViewIfNeeded();
  }
}

/** One page to load: its folders, the settings of each sample of the sheet in its order, and whether a person watches. */
export interface PageToLoad extends PageFolders {
  readonly samples: readonly SampleSettings[];
  readonly watched: boolean;
  /** Whether this page does what comes out the same on every page: show each modal window alone, and read every text. */
  readonly alone: boolean;
  /** The color scheme the system of the reader asks for. The library follows it unless the page names a theme. */
  readonly scheme: 'light' | 'dark';
}

// One page at a time for each share of the processors, in every file that loads pages: the two files of pages, in each of the engines.
const FILES_OF_PAGES = 2;
const pageSlot = atOnce(pagesAtOnce({ processors: availableParallelism(), files: FILES_OF_PAGES * ENGINE_NAMES.length }));

// The limit on one page, from its tab opening to the last thing read from it. It ends a page that hangs, before the limit on the whole file. A
// page takes a few seconds on a fast machine, and the heaviest came close to 60 s on a GitHub runner with 4 processors, so the limit is three
// times that. There is none while a person watches, who ends the page.
const PAGE_LIMIT_MS = readShow(process.env).watched ? 0 : 180_000;

// Opens the page of the folder `at.page` in the tab of a context, waits until it is drawn, and gives the tab and the list its errors go to.
async function openPage(context: BrowserContext, at: PageFolders): Promise<{ readonly page: Page; readonly errors: readonly string[] }> {
  const errors: string[] = [];
  await context.route(`${ORIGIN}/**`, answer(at, errors));
  const page = await context.newPage();
  collectErrors(page, errors);
  const open = openRequests(page);
  try {
    await page.goto(`${ORIGIN}/`, { waitUntil: 'load', timeout: PAGE_LIMIT_MS });
  } catch (error) {
    if (!(error instanceof playwrightErrors.TimeoutError)) {
      throw error;
    }
    const state = await page.evaluate(() => `${document.readyState} at ${location.href}`).catch((reason: unknown) => String(reason));
    throw new Error(
      `The page ${path.basename(at.page)} did not load (${state}). Requests not finished: ${[...open].join(', ') || 'none'}. Errors: ${errors.join('; ') || 'none'}`,
      { cause: error },
    );
  }
  await page.evaluate(drawn);
  return { page, errors };
}

/** Where a page is and how its tab is set: the motion is always reduced. */
export interface PageInTab {
  readonly folders: PageFolders;
  readonly tab: BrowserContextOptions;
}

/** What reads a page: it gets the tab, the errors of the page, and a function to say which step it is in, for the message when it is late. */
export type ReadPage<T> = (page: Page, errors: readonly string[], step: (name: string) => void) => Promise<T>;

/** Opens a page in a tab of its own when a place is free, gives the tab and its errors to `read`, and closes the tab when `read` ends. */
export async function inTab<T>(browser: Browser, { folders, tab }: PageInTab, read: ReadPage<T>): Promise<T> {
  return pageSlot(async () => {
    const context = await browser.newContext({ ...tab, reducedMotion: 'reduce' });
    try {
      const work = (step: (name: string) => void): Promise<T> => {
        step('opening the page');
        return openPage(context, folders).then(({ page, errors }) => {
          step('reading the page');
          return read(page, errors, step);
        });
      };
      return await inTime(work, { limitMs: PAGE_LIMIT_MS, name: path.basename(folders.page) });
    } finally {
      await context.close();
    }
  });
}

const readContrast = async (page: Page): Promise<z.infer<typeof contrastSchema>> => contrastSchema.parse(await page.evaluate(MEASURE_CONTRAST));

/** What a page in the look of a brand came to: its errors, how many kinds of text were measured, and the texts drawn with too little contrast. */
export interface BrandReport {
  readonly errors: readonly string[];
  /** The font families the page drew text in. */
  readonly fonts: readonly string[];
  readonly checked: number;
  readonly below: readonly string[];
}

// Runs in the page: the families of which a face loaded. The browser loads a face only for text that is drawn in it.
const loadedFamilies = (): string[] =>
  [...new Set([...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replace(/^"|"$/g, '')))].toSorted();

/** The font families that the page drew text in. */
export const readFonts = async (page: Page): Promise<readonly string[]> => z.array(z.string()).parse(await page.evaluate(loadedFamilies));

/** Loads the page in the look of its brand, in a tab of its own, and reads the contrast of its texts. */
export const loadBrandPage = (browser: Browser, at: PageFolders, scheme: 'light' | 'dark'): Promise<BrandReport> =>
  inTab(browser, { folders: at, tab: { colorScheme: scheme } }, async (page, errors) => ({
    ...(await readContrast(page)),
    errors,
    fonts: await readFonts(page),
  }));

/** Loads the page in a tab of its own and reports what it came to. */
export function loadPage(browser: Browser, at: PageToLoad): Promise<PageReport> {
  // A part that turns or slides is in a new place in every frame, and so is how far it reaches. The page is read with motion reduced, which
  // every component honors by standing still, so what is measured does not depend on the frame it is measured in.
  return inTab(browser, { folders: at, tab: { colorScheme: at.scheme } }, async (page, errors, step) => {
    const read: unknown = await page.evaluate(readPage, at.samples);
    step('showing the modal windows');
    const modals = await showModals(page, at);
    step('reading the rooms and the drawings');
    const samplesThatLeaveTheirRoom = (await hasRooms(page)) ? [] : z.array(z.string()).parse(await page.evaluate(SAMPLES_OUT_OF_ROOM));
    const drawings: unknown = at.scheme === 'light' ? JSON.parse(await page.evaluate(readDrawings)) : [];
    if (at.watched) {
      await walk(page);
    }
    step('reading the texts');
    const contrast = at.alone ? await readContrast(page) : { checked: 0, below: [] };
    const joined: unknown = at.alone ? await page.evaluate(wordsReadAsOne) : [];
    const broken: unknown = at.alone ? await page.evaluate(brokenSentences) : [];
    const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    step('measuring the slots');
    // Last, because it puts an element in the slots for a moment, and a component that watches its content draws itself again after that.
    const slotWidths = at.alone && at.scheme === 'light' ? await page.evaluate(slotsWithWrongWidth) : { asked: 0, wrong: [] };
    step('turning the page right to left');
    // After the rest, because it turns the page right to left for a moment.
    const arrows = at.alone && at.scheme === 'light' ? await page.evaluate(arrowsNotTurned) : { checked: 0, notTurned: [] };
    return pageReportSchema.parse({
      ...Object(read),
      ...modals,
      samplesThatLeaveTheirRoom,
      textsChecked: contrast.checked,
      textsBelowContrast: contrast.below,
      wordsReadAsOne: joined,
      brokenSentences: broken,
      slotWidths,
      arrows,
      drawings,
      background,
      errors,
    });
  });
}
