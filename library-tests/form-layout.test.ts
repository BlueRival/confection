// The form layout in each engine: fields take their columns, move down in order when the form is narrow, and never move up into an empty place.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const LAYOUT = `${readPrefix()}-form-layout`;
const ADDRESS = `${readPrefix()}-address-entry`;
const field = (name: string, columns = 1): string =>
  `<div id="${name}" data-columns="${columns}" style="height: 40px"><button>${name}</button></div>`;
const BODY = `<div id="form"><${LAYOUT} id="three" columns="3">${field('a', 2)}${field('b', 2)}${field('c')}${field('d', 9)}</${LAYOUT}>
  <${LAYOUT} id="twelve" columns="12">${field('city', 5)}${field('state', 4)}${field('zip', 3)}</${LAYOUT}>
  <${ADDRESS} id="address"></${ADDRESS}></div>`;

describe.each(ENGINE_NAMES)('a form layout in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [LAYOUT, ADDRESS]);
    await page.locator(`#address [part="zip"]`).waitFor();
  });
  afterAll(() => browser.close());

  /** The lines of a form of this width, each with its fields as "name:width". */
  const linesOf = (id: string, width: number): Promise<string[]> =>
    page.evaluate(
      ([layout, size]) => {
        document.getElementById('form')?.style.setProperty('width', `${size}px`);
        const host = document.getElementById(layout);
        const fields =
          [...(host?.children ?? [])].length > 0
            ? [...(host?.children ?? [])]
            : [...(host?.shadowRoot?.querySelectorAll('[part="zip"], [part="state"], [part="city"], [part="unit"], [part="street"]') ?? [])];
        const lines = new Map<number, string[]>();
        for (const one of fields) {
          const box = one.getBoundingClientRect();
          const top = Math.round(box.top);
          lines.set(top, [...(lines.get(top) ?? []), `${one.id.replace('f-', '')}:${Math.round(box.width)}`]);
        }
        return [...lines.entries()].toSorted(([one], [other]) => one - other).map(([, names]) => names.join(' '));
      },
      [id, width] as const,
    );

  it('gives each field its columns, and leaves a place empty when the next field does not fit', async () => {
    // Three columns of 200 with 16 between them. A field with more columns than the form takes them all.
    expect(await linesOf('three', 632)).toEqual(['a:416', 'b:416 c:200', 'd:632']);
  });

  it('puts the fields of a narrow form one under the other in the same order, each as wide as the form', async () => {
    expect(await linesOf('three', 560)).toEqual(['a:368', 'b:368 c:176', 'd:560']);
    expect(await linesOf('three', 420)).toEqual(['a:420', 'b:420', 'c:420', 'd:420']);
  });

  it('keeps what still fits on one line, and fills the line', async () => {
    expect(await linesOf('twelve', 632)).toEqual(['city:254 state:200 zip:146']);
    const [first, second, ...more] = await linesOf('twelve', 330);
    expect([first, more]).toEqual(['city:330', []]);
    expect(second).toMatch(/^state:\d+ zip:\d+$/);
    expect((second?.match(/\d+/g) ?? []).reduce((sum, width) => sum + Number(width), 16)).toBe(330);
    expect(await linesOf('twelve', 240)).toEqual(['city:240', 'state:240', 'zip:240']);
  });

  it('goes from field to field with the Tab key in the order of the lines', async () => {
    await linesOf('three', 632);
    await page.locator('#a button').focus();
    const names: (string | undefined)[] = [];
    for (let count = 0; count < 3; count += 1) {
      await page.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
      names.push(await page.evaluate(() => document.activeElement?.textContent));
    }
    expect(names).toEqual(['b', 'c', 'd']);
  });

  it('is in the address: city, state and ZIP code share a line, on a phone the last two', async () => {
    expect((await linesOf('address', 632)).map((line) => line.replaceAll(/:\d+/g, ''))).toEqual(['street', 'unit', 'city state zip']);
    expect((await linesOf('address', 330)).map((line) => line.replaceAll(/:\d+/g, ''))).toEqual(['street', 'unit', 'city', 'state zip']);
    await page.locator('#address').evaluate((address) => Object.assign(address, { columns: 1 }));
    await expect.poll(async () => (await linesOf('address', 632)).length).toBe(5);
  });
});
