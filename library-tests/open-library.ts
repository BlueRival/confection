// Opens a page that can load the built library, as a page of a user does, and answers every request from the files of the build.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { libraryDescriptionSchema } from '../builder/boundaries/library-description.ts';

const DIST = path.resolve(import.meta.dirname, '..', 'dist');
const ORIGIN = 'https://library.test';
const TYPES: Readonly<Record<string, string>> = { '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };

/** The start of the name of every element of the build. */
export const readPrefix = (): string => libraryDescriptionSchema.parse(JSON.parse(fs.readFileSync(path.join(DIST, 'library.json'), 'utf8'))).prefix;

/** Opens a page with this body. The elements in it are not components until `registerLibrary` runs. */
export async function openLibraryPage(browser: Browser, body: string): Promise<Page> {
  const page = await browser.newPage();
  await page.route(`${ORIGIN}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') {
      return route.fulfill({ contentType: 'text/html', body: `<!doctype html><body style="margin:0">${body}` });
    }
    return route.fulfill({
      contentType: TYPES[path.extname(pathname)] ?? 'text/plain',
      body: fs.readFileSync(path.join(DIST, 'components', path.basename(pathname))),
    });
  });
  await page.goto(ORIGIN);
  return page;
}

// Loads the styles of the library, runs a script that takes `register` from a module of it, and waits until every one of these elements has drawn itself,
// those in a shadow root too.
async function register(page: Page, from: { readonly module: string; readonly name: string }, elements: readonly string[]): Promise<void> {
  for (const file of ['tokens.css', 'elements.css']) {
    await page.addStyleTag({ url: `${ORIGIN}/${file}` });
  }
  await page.addScriptTag({ type: 'module', content: `import { ${from.name} as register } from '${ORIGIN}/${from.module}'; register();` });
  for (const element of elements) {
    await page
      .locator(`${element}.hydrated`)
      .nth((await page.locator(element).count()) - 1)
      .waitFor();
  }
}

/** Registers every component with `defineAll`, and waits until each of these elements has drawn itself. */
export const registerLibrary = (page: Page, elements: readonly string[]): Promise<void> =>
  register(page, { module: 'define-all.js', name: 'defineAll' }, elements);

/** Registers one component with the function of its own module, and waits until it has drawn itself. */
export const registerComponent = (page: Page, element: string): Promise<void> =>
  register(page, { module: `${element}.js`, name: 'defineCustomElement' }, [element]);
