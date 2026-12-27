// Where a floating button group is: in each corner of the window while the page scrolls, and in each corner of its parent.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const TAG = `${prefix}-floating-button-group`;
const CORNERS = ['top-start', 'top-end', 'bottom-start', 'bottom-end'];
const EDGE = 16;
const BUTTONS = `<${prefix}-button label="Add a folder"></${prefix}-button><${prefix}-button label="Note"></${prefix}-button>`;
const group = (settings: string): string => `<${TAG} label="Add" ${settings}>${BUTTONS}</${TAG}>`;
const TALL = '<div style="block-size: 3000px"></div>';

interface Box {
  readonly top: number;
  readonly bottom: number;
  readonly left: number;
  readonly right: number;
}

const boxOf = (page: Page, selector: string): Promise<Box> =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const { top, bottom, left, right } = element.getBoundingClientRect();
      return { top, bottom, left, right };
    });

const windowOf = (page: Page): Promise<Box> =>
  page.evaluate(() => ({ top: 0, left: 0, bottom: window.innerHeight, right: document.documentElement.clientWidth }));

// How far a box is from the two edges of its corner in another box.
function distances(corner: string, box: Box, within: Box): number[] {
  const block = corner.startsWith('top') ? box.top - within.top : within.bottom - box.bottom;
  const inline = corner.endsWith('start') ? box.left - within.left : within.right - box.right;
  return [Math.round(block), Math.round(inline)];
}

// Whether the buttons are beside the button that shows them, on the side of the middle.
function isAway(orientation: string, corner: string, buttons: Box, toggle: Box): boolean {
  if (orientation === 'vertical') {
    return corner.startsWith('top') ? buttons.top >= toggle.bottom : buttons.bottom <= toggle.top;
  }
  return corner.endsWith('start') ? buttons.left >= toggle.right : buttons.right <= toggle.left;
}

describe.each(ENGINE_NAMES)('in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (body: string): Promise<Page> => {
    const page = await openLibraryPage(browser, body);
    await registerLibrary(page, [TAG, `${prefix}-button`]);
    return page;
  };
  it('stays in each corner of the window while the page scrolls, as a row and as a column', async () => {
    const found = [];
    for (const corner of CORNERS) {
      const html = group(`placement="${corner}" orientation="${corner.endsWith('start') ? 'horizontal' : 'vertical'}"`);
      const page = await open(corner.startsWith('top') ? html + TALL : TALL + html);
      for (const scroll of [0, 1200]) {
        await page.evaluate((top) => window.scrollTo(0, top), scroll);
        found.push(distances(corner, await boxOf(page, `${TAG} >> [part="group"]`), await windowOf(page)));
      }
      await page.close();
    }
    expect(found).toEqual(Array.from({ length: 8 }, () => [EDGE, EDGE]));
  });

  it('is in each corner of its parent, which needs no styles for it', async () => {
    const page = await open(
      CORNERS.map((corner) => `<section id="${corner}" style="block-size: 300px">${group(`anchor="parent" placement="${corner}"`)}</section>`).join(
        '',
      ),
    );
    const found = [];
    for (const corner of CORNERS) {
      found.push(distances(corner, await boxOf(page, `#${corner} [part="group"]`), await boxOf(page, `#${corner}`)));
    }
    expect(found).toEqual(CORNERS.map(() => [EDGE, EDGE]));
    await page.close();
  });

  it('shows the buttons of a collapsible group from its corner toward the middle, inside the window', async () => {
    const cases = CORNERS.flatMap((corner) =>
      ['vertical', 'horizontal'].map((orientation) => ({ corner, orientation, id: `${corner}-${orientation}` })),
    );
    const page = await open(
      cases
        .map(({ corner, orientation, id }) => {
          const settings = `anchor="parent" collapsible placement="${corner}" orientation="${orientation}"`;
          return `<section id="${id}" style="block-size: 300px">${group(settings)}</section>`;
        })
        .join(''),
    );
    const found = [];
    for (const { corner, orientation, id } of cases) {
      const [toggle, buttons] = [`#${id} [part="toggle"]`, `#${id} [part="buttons"]`];
      // In the middle of the window there is room on both sides, so the corner alone decides the side.
      await page.locator(toggle).evaluate((element) => element.scrollIntoView({ block: 'center' }));
      await page.locator(toggle).click();
      await page.locator(buttons).waitFor();
      const away = isAway(orientation, corner, await boxOf(page, buttons), await boxOf(page, toggle));
      const { left, right } = await boxOf(page, buttons);
      const inside = left >= 0 && right <= (await windowOf(page)).right;
      await page.locator(`#${id} ${prefix}-button`).last().click();
      await page.locator(buttons).waitFor({ state: 'hidden' });
      found.push({ id, away, inside, focus: await page.evaluate(() => document.activeElement?.closest('section')?.id) });
    }
    expect(found).toEqual(cases.map(({ id }) => ({ id, away: true, inside: true, focus: id })));
    await page.close();
  });
});
