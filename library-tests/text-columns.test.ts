// Text columns in each engine: as many columns as fit, a heading across all of them, and a block that stays whole.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const COLUMNS = `${readPrefix()}-text-columns`;
const TEXT = `<p>${'Some words of a text. '.repeat(12)}</p>`;
const BODY = `<div id="columns" class="${COLUMNS} ${COLUMNS}--three"><h2 class="${COLUMNS}__across">Title</h2>
  ${TEXT.repeat(4)}<div id="whole" class="${COLUMNS}__whole" style="height: 90px">Card</div>${TEXT.repeat(3)}</div>`;

describe.each(ENGINE_NAMES)('text columns in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, []);
  });
  afterAll(() => browser.close());

  // Where the lines of the text start, one number for each column.
  const starts = (width: number) =>
    page.evaluate((size) => {
      const columns = document.getElementById('columns');
      columns?.style.setProperty('width', `${size}px`);
      const boxes = [...(columns?.querySelectorAll('p') ?? [])].flatMap((one) => [...one.getClientRects()]);
      return new Set(boxes.map((box) => Math.round(box.left))).size;
    }, width);

  it('has as many columns as fit, and one on a phone', async () => {
    expect([await starts(1100), await starts(620), await starts(320)]).toEqual([3, 2, 1]);
  });

  it('puts a heading over all columns and keeps a block whole', async () => {
    await starts(1100);
    const [title, parts] = await page.evaluate(() => [
      document.querySelector('h2')?.getBoundingClientRect().width,
      document.getElementById('whole')?.getClientRects().length,
    ]);
    expect([title, parts]).toEqual([1100, 1]);
  });
});
