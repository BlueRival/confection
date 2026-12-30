// The tree in each engine: texts that line up in columns at every level, and rows that hold controls of the page.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TREE = `${readPrefix()}-tree-view`;
const NODES = [
  {
    id: 'drive',
    label: 'Drive',
    detail: ['4.2 GB', 'December 12'],
    children: [
      { id: 'lease', label: 'Lease', detail: ['1.8 MB', 'May 2'] },
      { id: 'notes', label: 'Notes' },
    ],
  },
];
const BODY = `<${TREE} style="width: 700px"><button slot="lease-end">Share</button><span slot="notes">Our <i>own</i> text <input></span></${TREE}>`;

describe.each(ENGINE_NAMES)('a tree in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TREE]);
    await page.locator(TREE).evaluate((tree, nodes) => Object.assign(tree, { nodes, expanded: ['drive'] }), NODES);
    await page.locator('[data-id="notes"]').waitFor();
  });
  afterAll(() => browser.close());

  const selected = (): Promise<string | null> => page.locator(TREE).getAttribute('selected');

  it('lines up the texts of a column at every level', async () => {
    const ends = await page.locator('[part="detail"]').evaluateAll((all) => all.map((one) => Math.round(one.getBoundingClientRect().right)));
    expect(ends).toHaveLength(4);
    expect([ends[0], ends[1]]).toEqual([ends[2], ends[3]]);
  });

  it('leaves the clicks and the keys of a control in a row to the control', async () => {
    await page.locator('button').click();
    await page.locator('input').click();
    await page.keyboard.type('a d');
    await page.keyboard.press('Home');
    expect(await page.locator('input').inputValue()).toBe('a d');
    expect(await page.locator('input').evaluate((input) => input === document.activeElement)).toBe(true);
    expect(await selected()).toBeFalsy();
  });

  it('selects a row by a click on the content of the page in it', async () => {
    await page.locator('i').click();
    await expect.poll(selected).toBe('notes');
  });
});
