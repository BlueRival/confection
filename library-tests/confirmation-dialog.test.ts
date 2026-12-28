// The confirmation dialog in each engine: where the focus starts, and the color of the button that deletes.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const [DIALOG, MODAL, BUTTON, TEXT] = ['confirmation-dialog', 'modal-dialog', 'button', 'text-input'].map((name) => `${prefix}-${name}`);
const TAGS = [DIALOG, MODAL, BUTTON].map(String);

// The part of the dialog that holds the focus.
const focused = (page: Page): Promise<string | null> =>
  page.evaluate(() => document.activeElement?.shadowRoot?.activeElement?.getAttribute('part') ?? null);

// Whether the confirm button is drawn in the color of actions that delete.
const isDestructive = (page: Page): Promise<boolean> =>
  page
    .locator('#ask [part="confirm-button"]')
    .locator('button')
    .evaluate((button) => {
      const probe = Object.assign(document.createElement('i'), { style: 'background: var(--cf-color-action-destructive-background)' });
      document.body.append(probe);
      const { backgroundImage, backgroundColor } = getComputedStyle(button);
      return `${backgroundImage} ${backgroundColor}`.includes(getComputedStyle(probe).backgroundColor);
    });

describe.each(ENGINE_NAMES)('a destructive confirmation in %s', (engine) => {
  let browser: Browser;
  const ask = async (settings: string, open: string): Promise<Page> => {
    const page = await openLibraryPage(
      browser,
      `<button id="opener">Delete</button><${DIALOG} id="ask" variant="destructive" heading="Delete it?" confirm-label="Delete" ${settings}></${DIALOG}>`,
    );
    await registerLibrary(page, settings.startsWith('require') ? [...TAGS, String(TEXT)] : TAGS);
    if (open) {
      await page.locator('#ask').evaluate((dialog) => Object.assign(dialog, { open: true }));
    }
    return page;
  };
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  it('starts on Cancel, when it is opened later and when the page starts with it open', async () => {
    for (const [settings, open] of [
      ['', 'later'],
      ['open', ''],
    ] as const) {
      const page = await ask(settings, open);
      await expect.poll(() => focused(page)).toBe('cancel-button');
      expect(await isDestructive(page)).toBe(true);
      await page.close();
    }
  });

  it('starts in the field when a name has to be typed', async () => {
    const page = await ask('require-text="storefront"', 'later');
    await expect.poll(() => focused(page)).toBe('confirm-text');
    await page.close();
  });
});
