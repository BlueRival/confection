// The empty state in each engine: nothing yet, a search that found nothing, and content that failed to load.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const [EMPTY, BUTTON] = [`${prefix}-empty-state`, `${prefix}-button`];
const BODY = `
  <${EMPTY} id="none" heading="No projects yet">Request your first project.<${BUTTON} slot="actions">Request a project</${BUTTON}></${EMPTY}>
  <${EMPTY} id="search" kind="no-results" noun="projects" query="payroll"></${EMPTY}>
  <${EMPTY} id="failed" kind="error" heading="We could not load the budget" reference="7F3K-92QD" status-href="#status">Try again.</${EMPTY}>`;

describe.each(ENGINE_NAMES)('an empty state in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [EMPTY, BUTTON]);
    await page.evaluate(() => {
      for (const name of ['cf-clear', 'cf-retry']) {
        const note = (): void => {
          document.body.dataset['heard'] = `${document.body.dataset['heard'] ?? ''}${name} `;
        };
        // The event ends at the empty state, so the document hears it on its way down.
        document.addEventListener(name, note, true);
      }
    });
  });
  afterAll(() => browser.close());

  it('names each region by its title, and only the failure is an alert', async () => {
    for (const name of ['No projects yet', 'No projects match "payroll"']) {
      await expect.poll(() => page.getByRole('region', { name, exact: true }).count()).toBe(1);
    }
    expect(await page.getByRole('alert', { name: 'We could not load the budget' }).count()).toBe(1);
  });

  it('draws the failure in the color of errors, and the others not', async () => {
    const colors = await page.locator('[part="art"]').evaluateAll((circles) => circles.map((circle) => getComputedStyle(circle).backgroundColor));
    expect([colors.length, colors[0] === colors[1], colors[0] === colors[2]]).toEqual([3, true, false]);
  });

  it('has the button of its kind, which tells the page', async () => {
    await page.getByRole('button', { name: 'Clear search' }).click();
    await page.getByRole('button', { name: 'Try again' }).click();
    expect(await page.evaluate(() => document.body.dataset['heard'])).toBe('cf-clear cf-retry ');
    expect(await page.getByRole('link', { name: 'Check service status' }).getAttribute('href')).toBe('#status');
  });
});
