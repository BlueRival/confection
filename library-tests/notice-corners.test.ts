// Every box that carries a message has the corners of the brand on all four corners and a line on all four sides, although one edge is thicker. The
// brand here has corners of 24 pixels, where a square corner shows.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const NOTICES = ['callout', 'error-callout', 'warning-callout', 'success-callout', 'key-insight-box', 'restricted-access-notice', 'alert-banner'];
const DOCUMENT_BOXES = ['decision-request', 'recommendation-block'];

describe('a box with a message', () => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch('chromium');
    const tags = NOTICES.map((name) => `<${prefix}-${name} heading="Title">Text</${prefix}-${name}>`);
    const boxes = DOCUMENT_BOXES.map((name) => `<section class="${prefix}-${name} ${prefix}-${name}--single">Text</section>`);
    const banner = `<${prefix}-alert-banner id="edge" edge-to-edge heading="Title">Text</${prefix}-alert-banner>`;
    page = await openLibraryPage(browser, `<div style="--${prefix}-radius-container: 24px">${[...tags, ...boxes].join('')}${banner}</div>`);
    await registerLibrary(
      page,
      NOTICES.map((name) => `${prefix}-${name}`),
    );
  });

  afterAll(() => browser.close());

  // The four corners and the four lines of the box in an element.
  const boxOf = (selector: string, block: string): Promise<{ readonly corners: string; readonly lines: readonly boolean[] }> =>
    page.locator(selector).evaluate((host, name) => {
      const style = getComputedStyle(host.shadowRoot?.querySelector(`.${name}`) ?? host);
      const lines = [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth];
      return { corners: style.borderRadius, lines: lines.map((width) => Number.parseFloat(width) > 0) };
    }, block);

  it.each(NOTICES)('has every corner and every line: %s', async (name) => {
    const block = /^(?:error|warning|success)-callout$/u.test(name) ? 'callout' : name;
    expect(await boxOf(`${prefix}-${name}:not(#edge)`, `${prefix}-${block}`)).toEqual({ corners: '24px', lines: [true, true, true, true] });
  });

  it.each(DOCUMENT_BOXES)('has every corner in a document: %s', async (name) => {
    expect((await boxOf(`.${prefix}-${name}`, `${prefix}-${name}`)).corners).toBe('24px');
  });

  it('is square and open at the end when it runs from edge to edge of the window', async () => {
    expect(await boxOf('#edge', `${prefix}-alert-banner`)).toEqual({ corners: '0px', lines: [true, false, true, true] });
  });
});
