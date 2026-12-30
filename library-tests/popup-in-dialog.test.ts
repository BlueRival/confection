// The popup of a picker and the menu of a button inside a modal dialog, in each engine: the body of the dialog scrolls, and the popup must not be cut off
// by it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const DIALOG = `${prefix}-modal-dialog`;
const ENTRIES = ['Open', 'Rename', 'Move', 'Copy', 'Share', 'Archive', 'Delete'];
const ITEMS = ENTRIES.map((label) => ({ label, value: label.toLowerCase() }));
const COLUMNS = ENTRIES.map((label) => ({ label, key: label.toLowerCase() }));

/** An element with a popup: its name, the part that is the popup, the settings that fill and open it, and the content of the page in it. */
interface Case {
  readonly name: string;
  readonly part: string;
  readonly settings: Readonly<Record<string, boolean | readonly object[]>>;
  readonly content?: string;
}

const CASES: readonly Case[] = [
  { name: 'date-picker', part: 'popup', settings: { open: true } },
  { name: 'date-range-picker', part: 'popup', settings: { open: true } },
  { name: 'color-picker', part: 'popup', settings: { open: true } },
  { name: 'dropdown-menu', part: 'menu', settings: { items: ITEMS, open: true } },
  { name: 'dropdown-menu', part: 'menu', settings: { items: ITEMS, open: true }, content: '<p slot="header">Records team</p>' },
  { name: 'combo-button', part: 'menu', settings: { items: ITEMS, open: true } },
  { name: 'column-chooser', part: 'panel', settings: { columns: COLUMNS, open: true } },
];

/** The pickers in windows that are too low for their popup above or under the field. */
const SHORT = ['date-picker', 'date-range-picker', 'color-picker'].flatMap((name) => [720, 360].map((height) => ({ name, height })));

/** The widths of the window that give the menubar a narrow and a wide bar. */
const WIDTHS = [600, 1280];
const MENUS = [{ label: 'File', children: ITEMS }];
const GROUPS = [{ label: 'Records', children: ENTRIES.map((label) => ({ label, href: `#${label}` })) }];

const bodyOf = (tag: string, content = ''): string =>
  `<${DIALOG} heading="Choose" open><${tag} id="field" label="Choice">${content}</${tag}></${DIALOG}>`;

interface Seen {
  readonly height: number;
  readonly inWindow: boolean;
  readonly hitAtTheEnd: string | undefined;
}

// Where the open popup is, and what a press on its last line would hit.
const seen = (page: Page, part: string): Promise<Seen> =>
  page.evaluate((name) => {
    const field = document.querySelector('#field');
    const popup = field?.shadowRoot?.querySelector(`[part="${name}"]`);
    if (!field || !popup) {
      throw new Error('the field has no popup');
    }
    const box = popup.getBoundingClientRect();
    return {
      height: box.height,
      inWindow: box.top >= 0 && box.bottom <= window.innerHeight,
      hitAtTheEnd: document.elementFromPoint(box.left + box.width / 2, box.bottom - 4)?.id,
    };
  }, part);

describe.each(ENGINE_NAMES)('a popup inside a modal dialog in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it.each(CASES)('shows the whole popup of $name, over the edge of the dialog', async ({ name, part, settings, content }) => {
    const tag = `${prefix}-${name}`;
    const page = await openLibraryPage(browser, bodyOf(tag, content));
    // A window with room for the two months of a range under the field: the test is about the edge of the dialog, not about the edge of the window.
    await page.setViewportSize({ width: 1280, height: 1100 });
    await registerLibrary(page, [DIALOG, tag]);
    await page.evaluate((given) => Object.assign(document.querySelector('#field') ?? {}, given), settings);
    await expect.poll(async () => (await seen(page, part)).height).toBeGreaterThan(150);
    // The dialog opens with a motion, and the popup follows the field through it.
    await expect.poll(() => seen(page, part), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.close();
  });

  it.each(WIDTHS)('shows the whole menu of a menubar in a window of %i, over the edge of the dialog', async (width) => {
    const tag = `${prefix}-menubar`;
    const page = await openLibraryPage(browser, bodyOf(tag));
    await page.setViewportSize({ width, height: 1100 });
    await registerLibrary(page, [DIALOG, tag]);
    await page.evaluate((items) => Object.assign(document.querySelector('#field') ?? {}, { items }), MENUS);
    await page.locator('#field [part="name"]').click();
    await expect.poll(async () => (await seen(page, 'menu')).height).toBeGreaterThan(150);
    await expect.poll(() => seen(page, 'menu'), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.close();
  });

  // A window with too little room above and under the field, and one that is lower than the popup, as on a phone that lies on its side.
  it.each(SHORT)('keeps the whole popup of $name in a window that is $height high', async ({ name, height }) => {
    const tag = `${prefix}-${name}`;
    const page = await openLibraryPage(browser, `<div style="height:${height / 2 - 40}px"></div><${tag} id="field" label="Choice"></${tag}>`);
    await page.setViewportSize({ width: 1280, height });
    await registerLibrary(page, [tag]);
    await page.evaluate(() => Object.assign(document.querySelector('#field') ?? {}, { open: true }));
    await expect.poll(async () => (await seen(page, 'popup')).height).toBeGreaterThan(150);
    await expect.poll(() => seen(page, 'popup'), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.close();
  });

  it('shows the whole context menu, over the edge of the dialog', async () => {
    const tag = `${prefix}-context-menu`;
    const page = await openLibraryPage(browser, bodyOf(tag, '<p id="row">A row</p>'));
    await page.setViewportSize({ width: 1280, height: 1100 });
    await registerLibrary(page, [DIALOG, tag]);
    await page.evaluate((items) => Object.assign(document.querySelector('#field') ?? {}, { items }), ITEMS);
    await page.locator('#row').click({ button: 'right' });
    await expect.poll(async () => (await seen(page, 'menu')).height).toBeGreaterThan(150);
    await expect.poll(() => seen(page, 'menu'), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.close();
  });

  // In a dialog the navigation is a list, and its panel is a part of the list. In a wide row the panel floats, and a bar that clips must not cut it off.
  it('shows the whole panel of a navigation in a bar that clips, and puts it back in the list when the bar gets narrow', async () => {
    const tag = `${prefix}-primary-navigation`;
    const page = await openLibraryPage(
      browser,
      `<div id="bar" style="container-type:inline-size;overflow:hidden;height:60px"><${tag} id="field"></${tag}></div>`,
    );
    await page.setViewportSize({ width: 1280, height: 800 });
    await registerLibrary(page, [tag]);
    await page.evaluate((items) => Object.assign(document.querySelector('#field') ?? {}, { items }), GROUPS);
    await page.locator('#field [part="group"]').click();
    await expect.poll(() => seen(page, 'panel'), { timeout: 4000 }).toMatchObject({ inWindow: true, hitAtTheEnd: 'field' });
    await page.evaluate(() => Object.assign(document.querySelector<HTMLElement>('#bar')?.style ?? {}, { width: '300px', height: 'auto' }));
    const panel = page.locator('#field [part="panel"]');
    await expect.poll(() => panel.evaluate((one) => [getComputedStyle(one).position, one.matches(':popover-open')])).toEqual(['static', false]);
    expect(await panel.evaluate((one) => one.getBoundingClientRect().height)).toBeGreaterThan(150);
    await page.close();
  });
});
