// The menus in each engine: the button with its icon, the menu of a narrow header, a menu that a name opens and the menu of a right click.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const [MENU, CONTEXT] = ['dropdown-menu', 'context-menu'].map((name) => `${prefix}-${name}`);
const BODY = `<div style="padding:200px">
  <${MENU} id="plain" label="Export" icon-start="download"></${MENU}>
  <${MENU} id="narrow" icon-start="menu" align="end"></${MENU}>
  <${MENU} id="dots" show="icon" label="Actions for the project"></${MENU}>
  <${MENU} id="user" variant="plain" align="end"><span slot="trigger">Jordan Rivera</span><p slot="header">Records team</p></${MENU}>
  <${CONTEXT} id="context"><p id="row" data-context="row-1">A row</p></${CONTEXT}>
</div>`;

const said = (page: Page): Promise<string | undefined> => page.evaluate(() => document.body.dataset['chosen']);

describe.each(ENGINE_NAMES)('the menus in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await page.evaluate(() => {
      for (const menu of document.querySelectorAll('[id]:not(p)')) {
        Object.assign(menu, {
          items: [
            { label: 'First', value: 'first' },
            { label: 'Second', value: 'second' },
          ],
        });
      }
      // The event ends at the menu, so the document hears it on its way down.
      document.addEventListener(
        'cf-select',
        (event) => {
          document.body.dataset['chosen'] = `${(event.target as Element).id}: ${(event as CustomEvent<{ value: string }>).detail.value}`;
        },
        true,
      );
    });
    await registerLibrary(page, [MENU, CONTEXT].map(String));
    return () => page.close();
  });
  afterAll(() => browser.close());

  it.each(['plain', 'narrow', 'dots', 'user'])('opens the menu "%s" from its button, chooses by key, and gives the focus back', async (id) => {
    const [trigger, menu] = [page.locator(`#${id} [part="trigger"]`), page.locator(`#${id} [role="menu"]`)];
    expect(await menu.isVisible()).toBe(false);
    await trigger.press('ArrowDown');
    await expect.poll(() => menu.isVisible()).toBe(true);
    await expect.poll(() => page.locator(`#${id} [role="menuitem"]:focus`).count()).toBe(1);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect.poll(() => said(page)).toBe(`${id}: second`);
    await expect.poll(() => menu.isVisible()).toBe(false);
    expect(await page.locator(`#${id} [part="trigger"]:focus`).count()).toBe(1);
  });

  it('names each button for a screen reader', async () => {
    for (const name of ['Export', 'Menu', 'Actions for the project']) {
      expect(await page.getByRole('button', { name, exact: true }).count()).toBe(1);
    }
  });

  it('opens the menu of a row at a right click', async () => {
    await page.locator('#row').click({ button: 'right' });
    await page.locator('#context [role="menuitem"]').first().click();
    await expect.poll(() => said(page)).toBe('context: first');
  });
});
