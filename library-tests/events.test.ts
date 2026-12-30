// The events of the built library in each engine: where an event ends, which component it names as its source, and in which order the focus events come.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();

const BODY = `<div id="page"><${prefix}-card id="card">
  <${prefix}-text-input id="name" label="Name"></${prefix}-text-input>
  <${prefix}-date-picker id="day" label="Day" value="2026-12-01"></${prefix}-date-picker>
  <${prefix}-form id="form"><form><${prefix}-text-input id="city" label="City" name="city"></${prefix}-text-input></form></${prefix}-form>
  <${prefix}-tabs id="tabs"><${prefix}-tabs-panel label="Address"><${prefix}-text-input id="street" label="Street"></${prefix}-text-input></${prefix}-tabs-panel></${prefix}-tabs>
</${prefix}-card></div>`;
const TAGS = ['card', 'text-input', 'date-picker', 'form', 'tabs', 'tabs-panel'].map((name) => `${prefix}-${name}`);
const NAMES = [`${prefix}-click`, `${prefix}-focus`, `${prefix}-blur`, `${prefix}-input`, `${prefix}-change`];
const PLACES = ['page', 'card', 'form', 'tabs'];

/** One line for each time an event reaches a place. */
const heardOn = async (page: Page, place: string): Promise<readonly string[]> => {
  const all = await page.evaluate(() => document.body.dataset['heard'] ?? '');
  return all.split(';').flatMap((line) => (line.startsWith(`${place} `) ? [line.slice(place.length + 1)] : []));
};

describe.each(ENGINE_NAMES)('the events of the library in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await page.evaluate(
      ({ names, places }) => {
        for (const place of places) {
          for (const name of names) {
            document.querySelector(`#${place}`)?.addEventListener(name, (event) => {
              const source: Element = Reflect.get(event, 'source');
              const target = event.target instanceof Element ? event.target.id : '';
              document.body.dataset['heard'] = `${document.body.dataset['heard'] ?? ''}${place} ${name} ${target} ${source.localName};`;
            });
          }
        }
      },
      { names: NAMES, places: PLACES },
    );
    await registerLibrary(page, TAGS);
    return () => page.close();
  });
  afterAll(() => browser.close());

  it('end at the outermost component, so the page around it hears none', async () => {
    await page.locator('#name input').fill('Dana');
    await page.locator('#name input').press('Tab');
    await expect.poll(() => heardOn(page, 'card')).toContain(`${prefix}-change name ${prefix}-text-input`);
    expect(await heardOn(page, 'page')).toEqual([]);
  });

  it('end at a form', async () => {
    await page.locator('#city input').fill('Oslo');
    await expect.poll(() => heardOn(page, 'form')).toContain(`${prefix}-input city ${prefix}-text-input`);
    expect((await heardOn(page, 'card')).filter((line) => line.includes(' city '))).toEqual([]);
  });

  it('go on through a component that sends the same event and only holds the one that changed', async () => {
    await page.locator('#street input').fill('Main Street 1');
    await page.locator('#street input').press('Tab');
    for (const place of ['tabs', 'card']) {
      await expect.poll(() => heardOn(page, place)).toContain(`${prefix}-change street ${prefix}-text-input`);
    }
  });

  it('name the smallest component that the person used, and come once from a component that is made of others', async () => {
    await page.locator('#day [part="button"]').click();
    await page.locator('#day [part="day"]', { hasText: /^15$/ }).first().click();
    await expect.poll(() => heardOn(page, 'card')).toContain(`${prefix}-change day ${prefix}-calendar`);
    expect((await heardOn(page, 'card')).filter((line) => line.startsWith(`${prefix}-change`))).toHaveLength(1);
  });

  it('say that the focus left one component before it came to the next', async () => {
    await page.locator('#name input').focus();
    await page.locator('#day input').first().focus();
    await expect
      .poll(() => heardOn(page, 'card'))
      .toEqual([
        `${prefix}-focus name ${prefix}-text-input`,
        `${prefix}-blur name ${prefix}-text-input`,
        `${prefix}-focus day ${prefix}-date-picker`,
      ]);
  });
});
