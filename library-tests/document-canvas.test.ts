// The canvas in each engine: a document that splits itself into sheets of paper, the same at every width of the screen, and printed one sheet to a page.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const CANVAS = `${PREFIX}-document-canvas`;
const TABLE = `${PREFIX}-table`;
const LIST = `${PREFIX}-ordered-list`;
const TEXT = `<p>${'One sentence of a long report about the lines between the offices. '.repeat(8)}</p>`;
const CHAPTER = `<h2 class="${PREFIX}-heading ${PREFIX}-heading--headline-sm">Chapter</h2>${TEXT.repeat(4)}`;
const canvas = (id: string, settings: string, content: string): string =>
  `<${CANVAS} id="${id}" header-start="Report" footer-start="Internal" ${settings}>${content}</${CANVAS}>`;
const BODY =
  canvas('letter', '', CHAPTER.repeat(6)) +
  `<div style="width: 320px">${canvas('phone', '', CHAPTER.repeat(6))}</div>` +
  canvas('a4', 'size="a4" orientation="landscape" margins="narrow"', TEXT) +
  canvas('table', '', `${TEXT}<${TABLE} caption="Desks" striped totals-label="All"></${TABLE}>${TEXT}`) +
  `<div style="width: 320px">${canvas('table-phone', '', `<${TABLE} caption="Desks"></${TABLE}>`)}</div>` +
  canvas('list', '', `${TEXT}<${LIST}>${Array.from({ length: 100 }, (_, index) => `<li>Item ${index + 1}</li>`).join('')}</${LIST}>${TEXT}`) +
  canvas('tall', '', `${TEXT}<div style="height: 1500px"></div>${TEXT}`);

/** Gives each table of the page a hundred rows. */
const fillTables = (page: Page): Promise<void> =>
  page.locator(TABLE).evaluateAll((tables) => {
    for (const table of tables) {
      const rows = Array.from({ length: 100 }, (_, index) => [`Office ${index + 1}`, String(index)]);
      Object.assign(table, { columns: [{ label: 'Office' }, { label: 'Desks', numeric: true }], rows, totals: ['4950'] });
    }
  });

/** For each row or item of the block with this id, how far it is from the text area of the sheet that it stands on: 0 where it stands inside. */
const outside = (page: Page, id: string, pieces: string): Promise<number[]> =>
  page.locator(`#${id}`).evaluate((host, selector) => {
    const bodies = Array.from(host.shadowRoot?.querySelectorAll('[part="sheet"]') ?? [], (sheet) => {
      const { top, bottom, width } = sheet.getBoundingClientRect();
      const margin = (width / 816) * 96;
      return { top: top + margin, bottom: bottom - margin };
    });
    const block = [...host.children].find((child) => child.querySelector(selector) ?? child.shadowRoot?.querySelector(selector));
    const found = [...(block?.querySelectorAll(selector) ?? []), ...(block?.shadowRoot?.querySelectorAll(selector) ?? [])];
    return found.map((piece) => {
      const { top, bottom } = piece.getBoundingClientRect();
      return Math.min(...bodies.map((body) => Math.max(0, body.top - top, bottom - body.bottom)));
    });
  }, pieces);

describe.each(ENGINE_NAMES)('a document canvas in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [CANVAS, TABLE, LIST]);
    await fillTables(page);
    await page.locator('#table [part="sheet"]').nth(2).waitFor({ state: 'attached' });
    await page.locator('#tall [part="sheet"]').nth(2).waitFor({ state: 'attached' });
  });
  afterAll(() => browser.close());

  const slotsOf = (id: string): Promise<string[]> => page.locator(`#${id}`).evaluate((host) => Array.from(host.children, (block) => block.slot));
  const sheetsOf = (id: string): Promise<{ width: number; height: number; free: number }[]> =>
    page.locator(`#${id} [part="sheet"]`).evaluateAll((sheets) =>
      sheets.map((sheet) => {
        const { width, height, bottom } = sheet.getBoundingClientRect();
        const last = sheet.querySelector('slot')?.assignedElements().at(-1);
        return { width, height, free: bottom - (last?.getBoundingClientRect().bottom ?? bottom) };
      }),
    );

  it('puts the text on sheets of letter paper, none of which it overfills', async () => {
    const sheets = await sheetsOf('letter');
    expect(sheets.length).toBeGreaterThan(2);
    for (const { width, height, free } of sheets) {
      expect([Math.round(width), Math.round(height)]).toEqual([816, 1056]);
      expect(free).toBeGreaterThanOrEqual(95);
    }
  });

  it('never leaves a heading at the end of a sheet', async () => {
    const alone = await page.locator('#letter').evaluate((host) => {
      const blocks = [...host.children];
      return blocks.filter((block, index) => block.localName === 'h2' && block.slot !== blocks[index + 1]?.slot).length;
    });
    expect(alone).toBe(0);
  });

  it('breaks the pages of a narrow screen where paper has them, with the sheets smaller', async () => {
    await expect.poll(() => slotsOf('phone')).toEqual(await slotsOf('letter'));
    const [first] = await sheetsOf('phone');
    expect(first?.width).toBeLessThanOrEqual(320);
    expect((first?.height ?? 0) / (first?.width ?? 1)).toBeCloseTo(11 / 8.5, 1);
  });

  it('takes the size, the turn and the margins of the paper', async () => {
    const [sheet] = await sheetsOf('a4');
    expect((sheet?.width ?? 0) / (sheet?.height ?? 1)).toBeCloseTo(297 / 210, 2);
    const inset = await page.locator('#a4').evaluate((host) => {
      const paper = host.shadowRoot?.querySelector('[part="sheet"]');
      return paper ? getComputedStyle(paper).paddingInlineStart : '';
    });
    expect(inset).toBe('48px');
  });

  it('makes the sheet of a block that is taller than paper longer, and cuts nothing', async () => {
    const [, tall] = await sheetsOf('tall');
    expect(tall?.height).toBeGreaterThanOrEqual(1692);
  });

  it('goes on with a long table on the next sheets, with its header row on each', async () => {
    const heights = (await sheetsOf('table')).map(({ height }) => Math.round(height));
    expect(heights.length).toBeGreaterThan(3);
    expect(new Set(heights)).toEqual(new Set([1056]));
    const rows = await outside(page, 'table', '[part="row"], [part="totals"], [data-repeated]');
    expect(rows).toHaveLength(100 + 1 + heights.length - 1);
    expect(Math.max(...rows)).toBeLessThan(1);
  });

  it('keeps one table with each row once for a screen reader', async () => {
    const table = page.locator(`#table ${TABLE}`);
    expect(await table.getByRole('row').count()).toBe(102);
    expect(await table.getByRole('columnheader').count()).toBe(2);
  });

  it('puts the text after a table below its last row', async () => {
    const [end, start] = await page.locator('#table').evaluate((host) => {
      const last = host.lastElementChild?.getBoundingClientRect().top ?? 0;
      return [host.querySelector('[caption]')?.getBoundingClientRect().bottom ?? 0, last];
    });
    expect((start ?? 0) - (end ?? 0)).toBeCloseTo(16, 0);
  });

  it('goes on with a long list on the next sheets', async () => {
    const heights = (await sheetsOf('list')).map(({ height }) => Math.round(height));
    expect(heights.length).toBeGreaterThan(2);
    expect(new Set(heights)).toEqual(new Set([1056]));
    const items = await outside(page, 'list', 'li');
    expect(items).toHaveLength(100);
    expect(Math.max(...items)).toBeLessThan(1);
  });

  it('keeps the rows inside the smaller sheets of a narrow screen', async () => {
    const [first, last] = await page.locator('#table-phone').evaluate((host) => {
      const sheets = [...(host.shadowRoot?.querySelectorAll('[part="sheet"]') ?? [])].map((sheet) => sheet.getBoundingClientRect());
      const box = host.getBoundingClientRect();
      return [(sheets[0]?.top ?? 0) - box.top, box.bottom - (sheets.at(-1)?.bottom ?? 0)];
    });
    expect(last).toBeCloseTo(first ?? 0, 0);
    await expect.poll(() => page.locator('#table-phone [part="sheet"]').count()).toBeGreaterThan(3);
    expect(Math.max(...(await outside(page, 'table-phone', '[part="row"]')))).toBeLessThan(1);
  });

  it('breaks a table at the same rows on a narrow screen and in a window that was almost closed', async () => {
    const rowsBefore = (id: string): Promise<number[]> =>
      page
        .locator(`#${id} ${TABLE}`)
        .evaluate((table) =>
          Array.from(table.shadowRoot?.querySelectorAll('[data-repeated]') ?? [], (row) => [...(row.parentElement?.children ?? [])].indexOf(row)),
        );
    const wide = await rowsBefore('table-phone');
    await page.locator('div:has(> #table-phone)').evaluate((box) => box.setAttribute('style', 'width: 3px'));
    await page.waitForTimeout(200);
    expect(await rowsBefore('table-phone')).toEqual(wide);
    await page.locator('div:has(> #table-phone)').evaluate((box) => box.setAttribute('style', 'width: 1000px'));
    await expect.poll(async () => Math.round((await sheetsOf('table-phone'))[0]?.width ?? 0)).toBe(816);
    expect(await rowsBefore('table-phone')).toEqual(wide);
  });

  it('takes a table back to one sheet when most of its rows go away', async () => {
    await page.locator(`#table-phone ${TABLE}`).evaluate((table) => Object.assign(table, { rows: [['Denver', '1']] }));
    await expect.poll(() => page.locator('#table-phone [part="sheet"]').count()).toBe(1);
    expect(await page.locator(`#table-phone ${TABLE} [data-repeated]`).count()).toBe(0);
  });

  it('splits again when the text changes', async () => {
    await page.locator('#a4').evaluate((host, text) => host.insertAdjacentHTML('beforeend', text), TEXT.repeat(12));
    await expect.poll(() => page.locator('#a4 [part="sheet"]').count()).toBeGreaterThan(1);
    expect(new Set(await slotsOf('a4')).size).toBe(await page.locator('#a4 [part="sheet"]').count());
  });
});

describe('a document canvas in print', () => {
  it('makes one page of paper from each sheet, of its size', async () => {
    const browser = await launch('chromium');
    const page = await openLibraryPage(browser, canvas('report', 'size="a4"', `${CHAPTER}<${TABLE}></${TABLE}>${CHAPTER}`));
    // In a narrow window the sheets are small on the screen, and still printed at the size of paper.
    await page.setViewportSize({ width: 400, height: 800 });
    await registerLibrary(page, [CANVAS, TABLE]);
    await fillTables(page);
    await page.locator('#report [part="sheet"]').nth(5).waitFor({ state: 'attached' });
    const sheets = await page.locator('#report [part="sheet"]').count();
    const pdf = (await page.pdf({ preferCSSPageSize: true, printBackground: true })).toString('latin1');
    await browser.close();
    const boxes = [...pdf.matchAll(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g)].map(([, width, height]) => [
      Math.round(Number(width)),
      Math.round(Number(height)),
    ]);
    expect(boxes).toEqual(Array.from({ length: sheets }, () => [595, 842]));
  });
});
