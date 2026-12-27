// A component with a wide and a narrow layout chooses by its own width. In a narrow column of a wide container it once took the wide layout, and what
// it holds ran out of the box.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const LAYOUTS = [
  { name: 'incident-communication', layout: 'incident-communication__layout' },
  { name: 'error-page', layout: 'error-page' },
  { name: 'status-page', layout: 'status-page__columns' },
];
const CONTENT = `<${prefix}-status-service name="Approvals" state="Operational"></${prefix}-status-service>`;
const HELP = `<${prefix}-error-page-help-item>555-0142</${prefix}-error-page-help-item>`;

const drawn = (id: string, width: number): string =>
  LAYOUTS.map(({ name }) => {
    const inside = { 'error-page': HELP, 'status-page': CONTENT }[name] ?? 'Payments are slow.';
    return `<div style="inline-size: ${width}px"><${prefix}-${name} id="${id}-${name}" heading="Payments">${inside}</${prefix}-${name}></div>`;
  }).join('');

describe.each(ENGINE_NAMES)('the layout of a component in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(
      browser,
      `<div style="container-type: inline-size; inline-size: 1240px">${drawn('narrow', 340)}</div>${drawn('wide', 1000)}`,
    );
    await registerLibrary(
      page,
      LAYOUTS.map(({ name }) => `${prefix}-${name}`),
    );
    await page.locator(`#narrow-incident-communication, #wide-incident-communication`).evaluateAll((hosts) => {
      for (const host of hosts) {
        Object.assign(host, { affected: [{ name: 'Payment confirmations', status: 'Operational' }] });
      }
    });
    await page.locator(`#wide-incident-communication .${prefix}-incident-communication__side`).waitFor();
  });

  afterAll(() => browser.close());

  const columns = (id: string, layout: string): Promise<number> =>
    page
      .locator(`#${id} .${prefix}-${layout}`)
      .first()
      .evaluate((part) => getComputedStyle(part).gridTemplateColumns.split(' ').length);

  it.each(LAYOUTS)('is one column in a narrow part of a wide container: $name', async ({ name, layout }) => {
    expect(await columns(`narrow-${name}`, layout)).toBe(1);
  });

  it.each(LAYOUTS)('is two columns in a wide box on a page without a container: $name', async ({ name, layout }) => {
    expect(await columns(`wide-${name}`, layout)).toBe(2);
  });
});
