// Uses one trial application in a browser the way a person does: reads the page, fills in the form, saves, opens the window and closes it. It reports
// what the page showed at each step, and every error of any kind. No server runs: each request is answered here, from the folder of the application.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';

const ORIGIN = 'http://localhost';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};
const VIEW = { width: 1280, height: 900 };
const EXAMPLE_BUTTONS = ['Save', 'Cancel'] as const;

/** What an application showed while it was used. */
export interface Visit {
  readonly errors: readonly string[];
  readonly titleFont: string;
  readonly fontsLoaded: readonly string[];
  readonly saved: string;
  readonly windowShown: readonly boolean[];
  readonly savedAfterDelete: number;
}

async function serve(page: Page, folder: string): Promise<void> {
  await page.route(`${ORIGIN}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = path.join(folder, pathname === '/' ? 'index.html' : pathname);
    if (!file.startsWith(folder + path.sep) || !fs.existsSync(file)) {
      return route.fulfill({ status: 404, body: 'Not found' });
    }
    return route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] ?? 'application/octet-stream', body: fs.readFileSync(file) });
  });
}

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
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
  return errors;
}

// The family of the title, and the families the browser has loaded a file of.
const readFonts = (page: Page): Promise<{ titleFont: string; fontsLoaded: string[] }> =>
  page.evaluate(async () => {
    await document.fonts.ready;
    const title = document.querySelector('h1');
    const loaded = [...document.fonts].filter(({ status }) => status === 'loaded').map(({ family }) => family.replaceAll('"', ''));
    return { titleFont: title === null ? '' : getComputedStyle(title).fontFamily, fontsLoaded: [...new Set(loaded)].toSorted() };
  });

async function saveAlert(page: Page): Promise<string> {
  await page.getByRole('textbox', { name: 'Alert name' }).fill('Spring budget');
  await page.getByRole('combobox', { name: 'Team' }).click();
  await page.getByRole('option', { name: 'Billing' }).click();
  await page.getByRole('checkbox', { name: 'Email the project owners' }).check();
  await page.getByRole('button', { name: 'Save alert' }).click();
  // The title comes from the type of callout that the application defines, and the text is the content it gives.
  const callout = page.locator('cf-callout');
  await callout.getByText('Alert saved').waitFor();
  return (await callout.innerText()).trim();
}

// Opens the window, closes it with Escape, and opens it again, which works only when the application heard that it was closed.
async function useWindow(page: Page, picture: string): Promise<boolean[]> {
  const dialog = page.getByRole('dialog', { name: 'Delete all alerts?' });
  const shown: boolean[] = [];
  const open = page.getByRole('button', { name: 'Delete all alerts' });
  await open.click();
  await dialog.waitFor({ state: 'visible' });
  shown.push(await dialog.isVisible());
  await page.screenshot({ path: picture });
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  shown.push(await dialog.isVisible());
  await open.click();
  await dialog.waitFor({ state: 'visible' });
  shown.push(await dialog.isVisible());
  await page.getByRole('button', { name: 'Delete alerts' }).click();
  await dialog.waitFor({ state: 'hidden' });
  return shown;
}

/** Uses the application in a folder, and writes two pictures of it: `<pictures>.png`, the whole page, and `<pictures>-window.png`. A use that fails writes `<pictures>-trace.zip`. */
export async function useApp(browser: Browser, folder: string, pictures: string): Promise<Visit> {
  const context = await browser.newContext({ viewport: VIEW, reducedMotion: 'reduce', colorScheme: 'light' });
  await context.tracing.start({ screenshots: true, snapshots: true });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    const errors = collectErrors(page);
    await serve(page, folder);
    await page.goto(`${ORIGIN}/`, { waitUntil: 'load' });
    await page.getByRole('button', { name: 'Save alert' }).waitFor();
    const saved = await saveAlert(page);
    const fonts = await readFonts(page);
    // The header sticks to the top of what is in view, so a picture of the whole page is taken from the top.
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: `${pictures}.png`, fullPage: true });
    const windowShown = await useWindow(page, `${pictures}-window.png`);
    const visit = { errors, ...fonts, saved, windowShown, savedAfterDelete: await page.locator('cf-callout').count() };
    await context.tracing.stop();
    return visit;
  } catch (error) {
    // A use that failed keeps its trace beside its pictures, for the trace viewer of Playwright.
    await context.tracing.stop({ path: `${pictures}-trace.zip` });
    throw error;
  } finally {
    await context.close();
  }
}

/** Which of these texts a person does not see in an application with JavaScript off. */
export async function missingWithoutScripts(browser: Browser, folder: string, texts: readonly string[]): Promise<string[]> {
  const context = await browser.newContext({ viewport: VIEW, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await serve(page, folder);
    await page.goto(`${ORIGIN}/`, { waitUntil: 'load' });
    const seen = await Promise.all(texts.map((text) => page.getByText(text).first().isVisible()));
    return texts.filter((_, index) => seen[index] !== true);
  } finally {
    await context.close();
  }
}

/** What the example of the project page showed: the names of its buttons, what it logged when each was pressed, and every error of any kind. */
export interface ExampleVisit {
  readonly errors: readonly string[];
  readonly buttons: readonly string[];
  readonly logged: readonly string[];
}

/** Opens example.html in the folder of an application and presses its Save and Cancel buttons, each found once by its name. */
export async function useExample(browser: Browser, folder: string): Promise<ExampleVisit> {
  const context = await browser.newContext({ viewport: VIEW, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    const errors = collectErrors(page);
    const logged: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'log') {
        logged.push(message.text());
      }
    });
    await serve(page, folder);
    await page.goto(`${ORIGIN}/example.html`, { waitUntil: 'load' });
    await page.getByRole('button', { name: 'Cancel' }).waitFor();
    const names: string[] = [];
    for (const name of EXAMPLE_BUTTONS) {
      const button = page.getByRole('button', { name, exact: true });
      if ((await button.count()) !== 1) {
        continue;
      }
      names.push(name);
      await button.click();
    }
    return { errors, buttons: names, logged };
  } finally {
    await context.close();
  }
}
