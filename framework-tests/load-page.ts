// Loads one page of the contact sheet in a browser and reports what happened: every error of any kind, and what each thing on the sheet came to.
// The page has an address of its own that no server answers: each request is answered here, from the folder of the page or from the built library.
import fs from 'node:fs';
import path from 'node:path';
import { errors as playwrightErrors } from 'playwright';
import type { Browser, Page, Route } from 'playwright';
import { z } from 'zod';
import { PACKAGE_PATH } from './pages.ts';

const ORIGIN = 'http://sheet.test';
const TYPES: Readonly<Record<string, string>> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json' };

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
});
export type PageReport = z.infer<typeof pageReportSchema>;

// The file that an address names, inside the folder it belongs to, or null when the address leaves that folder or names no file.
function fileOrNull(address: string, page: string, dist: string): string | null {
  const name = decodeURIComponent(new URL(address).pathname);
  const [base, rest] = name.startsWith(`${PACKAGE_PATH}/`) ? [dist, name.slice(PACKAGE_PATH.length + 1)] : [page, name === '/' ? 'index.html' : name.slice(1)];
  const file = path.resolve(base, rest);
  return file.startsWith(base + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
}

const answer = (page: string, dist: string) => async (route: Route): Promise<void> => {
  const file = fileOrNull(route.request().url(), fs.realpathSync(page), fs.realpathSync(dist));
  if (file === null) return route.fulfill({ status: 404, body: 'Not found' });
  return route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] ?? 'application/octet-stream', body: fs.readFileSync(file) });
};

// Every error a page can have: an exception, a message of the console that is an error or a warning, a request that failed, an answer that is an error.
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`exception: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') errors.push(`console ${message.type()}: ${message.text()}`);
  });
  page.on('requestfailed', (request) => errors.push(`request failed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`status ${response.status()}: ${response.url()}`);
  });
  return errors;
}

// Runs in the page, after its script has run. Resolves when every component on the sheet that is defined has rendered, which each marks with a
// class on itself, then reads the sheet.
async function readPage(samples: readonly SampleSettings[]): Promise<unknown> {
  const all = (kind: string): HTMLElement[] => [...document.querySelectorAll<HTMLElement>(`[data-sheet="${kind}"]`)];
  const defined = (one: HTMLElement): boolean => customElements.get(one.localName) !== undefined;
  // Every component on the page: the ones of the sheet, and the ones in the samples, which may be inside one another.
  const components = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>('[data-sheet="component"], [data-sheet="sample"] *')].filter((one) => one.localName.includes('-'));
  const pending = (): boolean => components().some((one) => defined(one) && !one.classList.contains('hydrated'));
  if (pending()) {
    await new Promise<void>((resolve) => {
      const observer = new MutationObserver(() => {
        if (pending()) return;
        observer.disconnect();
        resolve();
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });
    });
  }
  await document.fonts.ready;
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
  const hasBox = (one: HTMLElement): boolean => one.getClientRects().length > 0 || getComputedStyle(one).display === 'none' || getComputedStyle(one).display === 'contents';
  return {
    counts: { token: all('token').length, component: all('component').length, class: all('class').length, sample: all('sample').length },
    tokensWithNoValue: all('token').filter((one) => getComputedStyle(one).getPropertyValue('--applied').trim() === '').map((one) => one.textContent ?? ''),
    componentsNotDefined: components().filter((one) => !defined(one)).map((one) => one.localName),
    componentsNotRendered: components().filter((one) => defined(one) && !one.classList.contains('hydrated')).map((one) => one.localName),
    classesWithNoBox: all('class').filter((one) => !hasBox(one)).map((one) => one.className),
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
    samplesThatDrawNothing: all('sample').filter((one) => !within(one).some(hasSize)).map((one) => one.title),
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
  /** True makes the change; false only tells whether the page is in that state. */
  readonly act: boolean;
}
interface ModalState {
  readonly places: number[];
  /** For each place, the settings that open its window. */
  readonly opens: Readonly<Record<string, unknown>>[];
  readonly title: string;
  readonly shown: boolean;
}

// Runs in the page. The components of the samples at the places `hosts` each show a modal window, which a component inside them may draw. The one
// at the place `shown` is to show its window and every other is to have none. To close a window it is cancelled, the way the Escape key does; to
// open one, its component gets the settings of its sample again. The answer is null until the page is in that state. With no `hosts` nothing
// changes, and the answer tells which places show a modal window.
function modalStep(to: ModalStep): ModalState | null {
  const modalIn = (host: HTMLElement | undefined): HTMLDialogElement | null => {
    const left: (ShadowRoot | null)[] = [host?.shadowRoot ?? null];
    for (let at = left.pop(); at !== undefined; at = left.pop()) {
      const modal = at?.querySelector<HTMLDialogElement>('dialog:modal') ?? null;
      if (modal !== null) return modal;
      left.push(...[...(at?.querySelectorAll('*') ?? [])].flatMap((one) => (one.shadowRoot === null ? [] : [one.shadowRoot])));
    }
    return null;
  };
  // The whole page is searched once, for the first answer, which marks each component that shows a modal window. Later steps read the marks.
  const MARK = 'data-sheet-modal';
  if (to.hosts.length === 0) {
    const open = [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"] *')].filter((one) => one.shadowRoot !== null && modalIn(one) !== null);
    open.forEach((one) => one.setAttribute(MARK, ''));
  }
  const holders = [...document.querySelectorAll<HTMLElement>(`[${MARK}]`)];
  const sectionOf = (holder: HTMLElement | undefined): HTMLElement | null => holder?.closest<HTMLElement>('[data-sheet="sample"]') ?? null;
  // The settings a component has in its sample. One that the HTML of the sample opens by an attribute is opened by its setting `open`.
  const settingsOf = (holder: HTMLElement): Readonly<Record<string, unknown>> => {
    const section = sectionOf(holder);
    const sample = to.samples[[...document.querySelectorAll('[data-sheet="sample"]')].indexOf(Object(section))];
    if (section?.firstElementChild === holder && Object.keys(sample?.settings ?? {}).length > 0) return sample?.settings ?? {};
    return sample?.inner[holder.dataset['inner'] ?? ''] ?? { open: true };
  };
  const cancel = (modal: HTMLDialogElement | null): void => {
    if (modal?.dispatchEvent(new Event('cancel', { cancelable: true })) === true) modal.close();
  };
  if (to.act) to.hosts.forEach((place) => (place === to.shown ? Object.assign(holders[place] ?? {}, to.opens) : cancel(modalIn(holders[place]))));
  if (to.hosts.some((place) => (modalIn(holders[place]) !== null) !== (place === to.shown))) return null;
  const box = to.shown === null ? null : (modalIn(holders[to.shown])?.getBoundingClientRect() ?? null);
  return {
    places: holders.map((_holder, place) => place),
    opens: to.hosts.length === 0 ? holders.map(settingsOf) : [],
    title: sectionOf(holders[to.shown ?? -1])?.title ?? '',
    shown: box !== null && box.width > 0 && box.height > 0 && box.top >= 0 && box.left >= 0 && box.bottom <= innerHeight && box.right <= innerWidth,
  };
}

// Opens each modal window of the samples alone, then closes it, and tells which ones were not drawn inside the window of the browser. A window
// that does not open or close is a step that hangs, and Playwright's own limit ends the wait.
async function showModals(page: Page, samples: readonly SampleSettings[]): Promise<Pick<PageReport, 'modals' | 'modalsNotShown'>> {
  const set = async (step: Omit<ModalStep, 'act'>): Promise<ModalState> => {
    await page.evaluate(modalStep, { ...step, act: true });
    return Object(await (await page.waitForFunction(modalStep, { ...step, act: false })).jsonValue());
  };
  const { places, opens } = await set({ samples, hosts: [], shown: null, opens: {} });
  const seen: ModalState[] = [];
  for (const place of places) seen.push(await set({ samples: [], hosts: places, shown: place, opens: opens[place] ?? {} }));
  await set({ samples: [], hosts: places, shown: null, opens: {} });
  return { modals: seen.map((one) => one.title), modalsNotShown: seen.filter((one) => !one.shown).map((one) => one.title) };
}

// Runs in the page. The samples that leave their room: something they draw, such as an open menu, reaches below their section, where the next
// sample is.
const samplesOutOfRoom = (): string[] => [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].filter((one) => one.scrollHeight > one.clientHeight + 1).map((one) => one.title);

// Whether every sample came to be inside its room. The page gives a sample its room after each time one of its components draws, so the wait
// ends when the last one has. A sample that never fits is a step that hangs, and Playwright's own limit ends the wait.
async function hasRooms(page: Page): Promise<boolean> {
  try {
    await page.waitForFunction(() => [...document.querySelectorAll<HTMLElement>('[data-sheet="sample"]')].every((one) => one.scrollHeight <= one.clientHeight + 1));
    return true;
  } catch (error) {
    if (error instanceof playwrightErrors.TimeoutError) return false;
    throw error;
  }
}

// Brings each sample into view in turn, for a person who watches.
async function walk(page: Page): Promise<void> {
  const samples = page.locator('[data-sheet="sample"]');
  const count = await samples.count();
  for (let index = 0; index < count; index += 1) await samples.nth(index).scrollIntoViewIfNeeded();
}

/** One page to load: its folder, the folder of the built library, the settings of each sample of the sheet in its order, and whether a person watches. */
export interface PageToLoad {
  readonly page: string;
  readonly dist: string;
  readonly samples: readonly SampleSettings[];
  readonly watched: boolean;
}

/** Loads the page in a tab of its own and reports what it came to. */
export async function loadPage(browser: Browser, at: PageToLoad): Promise<PageReport> {
  const context = await browser.newContext();
  try {
    await context.route(`${ORIGIN}/**`, answer(at.page, at.dist));
    const page = await context.newPage();
    const errors = collectErrors(page);
    await page.goto(`${ORIGIN}/`, { waitUntil: 'load' });
    const read: unknown = await page.evaluate(readPage, at.samples);
    const modals = await showModals(page, at.samples);
    const samplesThatLeaveTheirRoom = (await hasRooms(page)) ? [] : await page.evaluate(samplesOutOfRoom);
    if (at.watched) await walk(page);
    return pageReportSchema.parse({ ...Object(read), ...modals, samplesThatLeaveTheirRoom, errors });
  } finally {
    await context.close();
  }
}
