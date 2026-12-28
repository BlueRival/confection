// The canvas in each engine: a document that splits itself into sheets of paper, the same at every width of the screen, and printed one sheet to a page.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const CANVAS = `${PREFIX}-document-canvas`;
const TEXT = `<p>${'One sentence of a long report about the lines between the offices. '.repeat(8)}</p>`;
const CHAPTER = `<h2 class="${PREFIX}-heading ${PREFIX}-heading--headline-sm">Chapter</h2>${TEXT.repeat(4)}`;
const canvas = (id: string, settings: string, content: string): string =>
  `<${CANVAS} id="${id}" header-start="Report" footer-start="Internal" ${settings}>${content}</${CANVAS}>`;
const BODY =
  canvas('letter', '', CHAPTER.repeat(6)) +
  `<div style="width: 320px">${canvas('phone', '', CHAPTER.repeat(6))}</div>` +
  canvas('a4', 'size="a4" orientation="landscape" margins="narrow"', TEXT) +
  canvas('tall', '', `${TEXT}<div style="height: 1500px"></div>${TEXT}`);

describe.each(ENGINE_NAMES)('a document canvas in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [CANVAS]);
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

  it('splits again when the text changes', async () => {
    await page.locator('#a4').evaluate((host, text) => host.insertAdjacentHTML('beforeend', text), TEXT.repeat(12));
    await expect.poll(() => page.locator('#a4 [part="sheet"]').count()).toBeGreaterThan(1);
    expect(new Set(await slotsOf('a4')).size).toBe(await page.locator('#a4 [part="sheet"]').count());
  });
});

describe('a document canvas in print', () => {
  it('makes one page of paper from each sheet, of its size', async () => {
    const browser = await launch('chromium');
    const page = await openLibraryPage(browser, canvas('report', 'size="a4"', CHAPTER.repeat(6)));
    await registerLibrary(page, [CANVAS]);
    await page.locator('#report [part="sheet"]').nth(1).waitFor({ state: 'attached' });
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
