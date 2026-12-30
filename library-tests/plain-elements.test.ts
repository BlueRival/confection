// What the components of the built library do with plain elements, such as a button of the page. The builder puts a class of its own between HTMLElement
// and the components (builder/builders/register/early-values.ts), and the code of the components must not notice it. The specs run without that class.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const [FORM, MENUBAR, POPOVER] = ['form', 'menubar', 'popover'].map((name) => `${PREFIX}-${name}`) as [string, string, string];
const BODY = `
  <${FORM}><form id="order"><input name="name" required /><button id="draft" formnovalidate>Keep as a draft</button></form></${FORM}>
  <${MENUBAR} label="Document"></${MENUBAR}>
  <${POPOVER}><button id="opener" slot="trigger">Help</button><p>Read this first.</p></${POPOVER}>`;

describe.each(ENGINE_NAMES)('plain elements in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [FORM, MENUBAR, POPOVER]);
  });
  afterAll(() => browser.close());

  it('are HTML elements for the components, and are not components', async () => {
    const answers = await page.evaluate((tag) => {
      const component = customElements.get(tag) ?? HTMLElement;
      const native = Object.getPrototypeOf(HTMLElement.prototype);
      const [host, button] = [document.querySelector(tag), document.querySelector('button')];
      // The class that the components have in place of HTMLElement is the last one before it.
      let base = component.prototype;
      while (Object.getPrototypeOf(Object.getPrototypeOf(base)) !== native) {
        base = Object.getPrototypeOf(base);
      }
      const Base = base.constructor;
      return [button instanceof Base, host instanceof Base, document instanceof Base, button instanceof component, host instanceof component];
    }, POPOVER);
    expect(answers).toEqual([true, true, false, false, true]);
  });

  it('send a form without a check when the button says so', async () => {
    const isSent = page.evaluate(
      () =>
        new Promise((resolve) => {
          document.addEventListener('submit', (event) => {
            resolve(!event.defaultPrevented);
            event.preventDefault();
          });
          setTimeout(() => resolve('not sent'), 2000);
        }),
    );
    await page.locator('#draft').click();
    expect(await isSent).toBe(true);
  });

  it('answer the arrow keys in a menubar', async () => {
    await page.locator(MENUBAR).evaluate((menubar) => {
      const children = [{ label: 'Open', value: 'open' }];
      Object.assign(menubar, {
        items: [
          { label: 'File', children },
          { label: 'Edit', children },
        ],
      });
    });
    await page.locator(MENUBAR).getByRole('menuitem', { name: 'File' }).focus();
    await page.keyboard.press('ArrowRight');
    const focused = () => page.locator(MENUBAR).evaluate((menubar) => menubar.shadowRoot?.activeElement?.textContent.trim());
    await expect.poll(focused).toBe('Edit');
  });

  it('get the focus back when Escape closes a popover', async () => {
    await page.locator('#opener').click();
    await page
      .locator(POPOVER)
      .evaluate((popover) => new Promise((resolve) => (Reflect.get(popover, 'open') === true ? resolve(1) : setTimeout(resolve, 300))));
    await page.keyboard.press('Escape');
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe('opener');
  });
});
