// The brand builder of the website in each engine: a visitor answers its four steps, sees each choice in the sample components, and downloads the brand file.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { Browser, FrameLocator, Locator, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { contrast } from '../builder/lib/engines/color.ts';
import { SHAPES } from '../builder/site-demo/brand-builder/shapes.ts';
import { stockTextOf } from '../builder/site-demo/brand-builder/stock-text.ts';
import { ENGINE_NAMES, launch } from './engines.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PAGES = path.join(ROOT, 'site', 'pages');
const LIBRARY = path.join(PAGES, 'brand-builder', 'public', 'library');
const ORIGIN = 'https://demo.test';
const ADDRESS = '/oss/confection/brand-builder/_assets/builder';
const TYPES: Readonly<Record<string, string>> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};
// The page of the website around the builder: its frame, and the address with the theme. The page at /phone has the width of a phone.
const around = (width: number): string =>
  `<!doctype html><style>iframe{width:${width}px;height:850px;border:0}</style><iframe src="${ADDRESS}"></iframe>`;
const WIDTHS: Readonly<Record<string, number>> = { '/': 1300, '/phone': 390 };
/** Two pictures differ for a person when at least this many values of their points differ by more than a sixteenth of the whole range. */
const SEEN = 250;
/**
 * The icons of thin and thick lines, and those of square and very round corners, differ for a person at the size of an icon when at least this many
 * values differ. Measured in the three engines: 12288 to 12900 for the lines, 1272 to 1733 for the corners.
 */
const ICON_LINES_SEEN = 5000;
const ICON_CORNERS_SEEN = 800;
const LINES = 'Line and border thickness';
const CORNERS = 'Corner shape';
/** The least contrast of text in the tool itself, WCAG 2.2 AA. */
const FOR_TEXT = 4.5;
/** The texts of the tool whose contrast is measured, each against the first background behind it: those of the first step, and those of the step of shapes. */
const TEXTS = [
  '.builder__title',
  '.builder__step',
  '.builder__question',
  '.builder__legend',
  '.builder__made-label',
  '.builder__clash',
  '.builder__warn',
  '.builder__window-title',
];
const SHAPE_TEXTS = ['.builder__question', '.builder__tiles legend', '.builder__tile-label'];

// The website serves a page without .html at its end.
function fileOf(pathname: string): string {
  const [, page = '', file = ''] = /^\/oss\/confection\/([a-z-]+)\/_assets\/(.*)$/u.exec(pathname) ?? [];
  const found = path.join(PAGES, page, 'public', file);
  return path.extname(found) === '' ? `${found}.html` : found;
}

describe('the files of the brand builder', () => {
  it('are those that its source and the stock give', async () => {
    const stock = stockTextOf(path.join(ROOT, 'builder', 'stock'), path.join(ROOT, 'src', 'components', 'content', 'code-block', 'code-block.css'));
    expect(fs.readFileSync(path.join(LIBRARY, 'stock.json'), 'utf8')).toBe(`${JSON.stringify(stock)}\n`);
    const { outputFiles } = await build({
      entryPoints: [path.join(ROOT, 'builder', 'site-demo', 'brand-builder', 'page', 'start.ts')],
      bundle: true,
      format: 'esm',
      platform: 'browser',
      target: 'es2022',
      minify: true,
      write: false,
    });
    expect(fs.readFileSync(path.join(LIBRARY, 'builder.js'), 'utf8') === outputFiles[0]?.text).toBe(true);
  });
});

/** A short number for the stylesheet of the brand in the samples, which changes when the brand does. */
const sheetOf = (samples: FrameLocator): Promise<number> =>
  samples.locator('#theme').evaluate((style) => {
    let sum = 0;
    for (const letter of style.textContent) {
      sum = (sum * 31 + letter.charCodeAt(0)) % 2147483647;
    }
    return sum;
  });

/** How many points of two pictures differ clearly. The page decodes them, so no library is needed for it. */
const differing = (page: Page, pictures: readonly string[]): Promise<number> =>
  page.evaluate(async (pair) => {
    const points: Uint8ClampedArray[] = [];
    for (const picture of pair) {
      const bytes = Uint8Array.from(atob(picture), (letter) => letter.charCodeAt(0));
      const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
      const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
      context?.drawImage(bitmap, 0, 0);
      points.push(context?.getImageData(0, 0, bitmap.width, bitmap.height).data ?? new Uint8ClampedArray());
    }
    const [first = new Uint8ClampedArray(), second = new Uint8ClampedArray()] = points;
    let count = first.length === second.length ? 0 : first.length;
    for (let at = 0; at < Math.min(first.length, second.length); at += 1) {
      count += Math.abs((first[at] ?? 0) - (second[at] ?? 0)) > 16 ? 1 : 0;
    }
    return count;
  }, pictures);

const hexOf = (color: string): string =>
  `#${(color.match(/\d+/gu) ?? [])
    .slice(0, 3)
    .map((part) => Number(part).toString(16).padStart(2, '0'))
    .join('')}`;

/** The color of a text and the first background behind it, as the browser draws them. */
const colorsOf = (text: Locator): Promise<readonly string[]> =>
  text.evaluate((element) => {
    const behind: string[] = [];
    for (let at: Element | null = element; at !== null; at = at.parentElement) {
      behind.push(getComputedStyle(at).backgroundColor);
    }
    return [getComputedStyle(element).color, behind.find((color) => !color.endsWith(', 0)') && color !== 'transparent') ?? 'rgb(255, 255, 255)'];
  });

describe.each(ENGINE_NAMES)('a visitor of the brand builder in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  let builder: FrameLocator;
  let samples: FrameLocator;
  const faults: string[] = [];
  const step = (id: string): Locator => builder.locator(`#step-${id}`);
  const light = (): Locator => builder.getByRole('region', { name: 'Light pages' });
  /** The color that a button of the samples is filled with. */
  const shadeOf = (name: string): Promise<string> =>
    samples.getByRole('button', { name, exact: true }).evaluate((one) => {
      const { backgroundImage, backgroundColor } = getComputedStyle(one);
      return /rgb\([^)]*\)/u.exec(backgroundImage)?.[0] ?? backgroundColor;
    });
  /** Opens the builder as a visitor who comes for the first time: with nothing kept from the test before. */
  const openNew = async (): Promise<void> => {
    await page.goto(`${ORIGIN}/`);
    await builder.locator('body').evaluate(() => sessionStorage.clear());
    await page.reload();
    await expect.poll(codes).toEqual(['#2557D6']);
  };
  /** A row of the colors of the visitor, and the color codes of all rows in their order. */
  const row = (index: number): Locator => builder.locator('.builder__color').nth(index);
  const codes = (): Promise<readonly string[]> => builder.locator('.builder__color-code').allTextContents();
  /** Adds a color and waits for its row: a second click while the page still draws the first can miss the button. */
  const addColor = async (): Promise<void> => {
    const before = (await codes()).length;
    await builder.getByRole('button', { name: 'Add a color' }).click();
    await expect.poll(async () => (await codes()).length).toBe(before + 1);
  };
  /** How many colors carry the mark of a color that the visitor changed. */
  const marks = (): Promise<number> => builder.locator('.builder__made--changed').count();
  /** The text of every warning about colors that are hard to see. */
  const warnings = (): Promise<string> =>
    builder.locator('cf-tooltip').evaluateAll((all) => all.map((one) => String(Reflect.get(one, 'text'))).join(' '));
  const open = async (text: string): Promise<void> => {
    await builder.locator('#file').setInputFiles({ name: 'lake.json', mimeType: 'application/json', buffer: Buffer.from(text) });
  };

  beforeAll(async () => {
    browser = await launch(engine);
    page = await browser.newPage({ viewport: { width: 1350, height: 900 } });
    builder = page.frameLocator('iframe');
    samples = builder.frameLocator('#samples');
    page.on('pageerror', ({ message }) => faults.push(message));
    await page.route('**/*', (route) => {
      const { pathname } = new URL(route.request().url());
      const width = WIDTHS[pathname];
      if (width !== undefined) {
        return route.fulfill({ contentType: 'text/html', body: around(width) });
      }
      const file = fileOf(pathname);
      if (!fs.existsSync(file)) {
        faults.push(`asked for ${route.request().url()}`);
        return route.abort();
      }
      return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'text/plain', body: fs.readFileSync(file) });
    });
  });
  afterAll(() => browser.close());

  /** Checks that each of the texts is on show and has the contrast that text needs. */
  const readable = async (texts: readonly string[]): Promise<void> => {
    for (const text of texts) {
      const shown = builder.locator(`${text}:visible`);
      const pairs = await Promise.all(Array.from({ length: await shown.count() }, (_, index) => colorsOf(shown.nth(index))));
      expect(pairs.length, text).toBeGreaterThan(0);
      expect(Math.min(...pairs.map(([front = '', back = '']) => contrast(hexOf(front), hexOf(back)))), text).toBeGreaterThanOrEqual(FOR_TEXT);
    }
  };

  it('changes the main color of the theme of the address and downloads its brand file', async () => {
    await page.goto(`${ORIGIN}/?theme=harbor`);
    const button = samples.getByRole('button', { name: 'Main button' });
    const look = (): Promise<string> =>
      button.evaluate((one) => {
        const { backgroundImage, fontFamily } = getComputedStyle(one);
        return `${/rgb\([^)]*\)/u.exec(backgroundImage)?.[0] ?? ''} ${fontFamily.split(',')[0] ?? ''}`;
      });
    await expect.poll(look).toBe('rgb(11, 37, 69) Inter');
    await row(0).locator('.builder__color-open').click();
    await builder.getByRole('textbox', { name: 'Main brand color', exact: true }).fill('#7A1F5C');
    await expect.poll(look).toBe('rgb(122, 31, 92) Inter');
    await builder.getByRole('radio', { name: 'Dark' }).click();
    await expect.poll(look).not.toBe('rgb(122, 31, 92) Inter');
    const bar = builder.getByRole('banner').getByRole('button', { name: 'Download brand file' });
    const [file] = await Promise.all([page.waitForEvent('download'), bar.click()]);
    expect(file.suggestedFilename()).toBe('harbor.json');
    expect(JSON.parse(fs.readFileSync(await file.path(), 'utf8'))).toMatchObject({
      color: { seeds: { keys: [{ hex: '#7A1F5C' }, { hex: '#B8860B' }] } },
    });
    expect(faults).toEqual([]);
  });

  it('closes an open list for a press on the samples and for a press on the page around the builder', async () => {
    await page.goto(`${ORIGIN}/`);
    const list = builder.locator('cf-select#start');
    const isOpen = (): Promise<boolean> => list.evaluate((one) => Reflect.get(one, 'open') === true);
    await list.getByRole('combobox').click();
    await expect.poll(isOpen).toBe(true);
    // The samples are a frame of the builder: the builder gets no press from there.
    await samples.locator('#samples-fonts').click();
    await expect.poll(isOpen).toBe(false);
    await list.getByRole('combobox').click();
    await expect.poll(isOpen).toBe(true);
    // The builder is a frame of this page: a press beside it is no press in the builder.
    await page.mouse.click(1325, 500);
    await expect.poll(isOpen).toBe(false);
    expect(faults).toEqual([]);
  });

  it('keeps the hue of a color that is dragged through gray and black and back', async () => {
    await page.goto(`${ORIGIN}/`);
    const picker = builder.locator('cf-color-picker').first();
    const hue = (): Promise<string | null> => picker.locator('#hue').getAttribute('aria-valuetext');
    await row(0).locator('.builder__color-open').click();
    // The mouse presses where the area is in the window, so the area is scrolled into it first.
    await picker.locator('.cf-color-picker__area').scrollIntoViewIfNeeded();
    const area = await picker.locator('.cf-color-picker__area').boundingBox();
    const { x = 0, y = 0, width = 0, height = 0 } = area ?? {};
    const code = picker.locator('#control');
    const start = await hue();
    await page.mouse.move(x + width * 0.8, y + height * 0.2);
    await page.mouse.down();
    // The corner at the top left is white, a color without a hue. The builder writes each color back in capital letters.
    await page.mouse.move(x, y, { steps: 4 });
    await expect.poll(() => code.inputValue()).toBe('#FFFFFF');
    // The bottom edge is black.
    await page.mouse.move(x + width * 0.5, y + height - 1, { steps: 4 });
    await page.mouse.move(x + width * 0.8, y + height * 0.2, { steps: 4 });
    await page.mouse.up();
    await expect.poll(() => code.inputValue()).toMatch(/^#[0-9A-F]{6}$/u);
    expect(start).toMatch(/^\d+°$/u);
    expect(await hue()).toBe(start);
    expect(faults).toEqual([]);
  });

  it('uses a second color for the accent button, a purple and a second blue too, and says under each color what the pages use it for', async () => {
    await page.goto(`${ORIGIN}/`);
    const accent = samples.getByRole('button', { name: 'Accent button' });
    const shade = (): Promise<string> =>
      accent.evaluate((one) => {
        const { backgroundImage, backgroundColor } = getComputedStyle(one);
        return /rgb\([^)]*\)/u.exec(backgroundImage)?.[0] ?? backgroundColor;
      });
    const says = (text: string): Promise<number> => row(1).getByText(text).count();
    await expect.poll(() => accent.count()).toBe(1);
    const without = await shade();
    await addColor();
    await row(1).locator('.builder__color-open').click();
    const second = builder.getByRole('textbox', { name: 'Accent color', exact: true });
    // A purple is where the links that were opened lie. Before, it was their color, which no sample shows.
    await second.fill('#7A00CC');
    await expect.poll(shade).toBe('rgb(122, 0, 204)');
    await expect.poll(() => says('Buttons like the one labeled "Accent button" use it.')).toBe(1);
    // A second blue beside the blue main color had no use.
    await second.fill('#0A84FF');
    await expect.poll(shade).not.toBe('rgb(122, 0, 204)');
    expect(await shade()).not.toBe(without);
    // A gray has no hue to make shades from, and the line says that the samples stay.
    await second.fill('#808080');
    await expect.poll(shade).toBe(without);
    await expect.poll(() => says("Gray, black or white won't change the samples.")).toBe(1);
    expect(faults).toEqual([]);
  });

  it('uses a red second color for the accent button too, and the button that deletes keeps a red of its own', async () => {
    await openNew();
    await addColor();
    await expect.poll(codes).toEqual(['#2557D6', '#F2A33A']);
    await row(1).locator('.builder__color-open').click();
    await builder.getByRole('textbox', { name: 'Accent color', exact: true }).fill('#D32F2F');
    await expect.poll(() => shadeOf('Accent button')).toBe('rgb(211, 47, 47)');
    await expect.poll(() => row(1).getByText('Buttons like the one labeled "Accent button" use it.').count()).toBe(1);
    expect(await shadeOf('Delete')).toMatch(/^rgb\((?!211, 47, 47\))/u);
    expect(faults).toEqual([]);
  });

  it('sorts the colors by dragging a handle, and the samples follow: the first color is the main one', async () => {
    await openNew();
    const main = samples.getByRole('button', { name: 'Main button' });
    const shade = (): Promise<string> => main.evaluate((one) => /rgb\([^)]*\)/u.exec(getComputedStyle(one).backgroundImage)?.[0] ?? '');
    await addColor();
    await addColor();
    await expect.poll(codes).toEqual(['#2557D6', '#F2A33A', '#1F9D8B']);
    await row(2).scrollIntoViewIfNeeded();
    const from = await row(2).locator('.builder__handle').boundingBox();
    const to = await row(0).boundingBox();
    await page.mouse.move((from?.x ?? 0) + 10, (from?.y ?? 0) + 10);
    await page.mouse.down();
    await page.mouse.move((from?.x ?? 0) + 10, (to?.y ?? 0) + 4, { steps: 5 });
    // The row follows the pointer, and a line over the first row shows where it would land.
    expect(await row(2).evaluate((one) => one.style.transform)).toMatch(/^translateY\(-\d/u);
    expect(await row(0).evaluate((one) => one.className)).toContain('builder__color--drop-before');
    await page.mouse.up();
    await expect.poll(codes).toEqual(['#1F9D8B', '#2557D6', '#F2A33A']);
    await expect.poll(shade).toBe('rgb(31, 157, 139)');
    expect(await row(0).evaluate((one) => one.style.transform)).toBe('');
    expect(faults).toEqual([]);
  });

  it('sorts the colors with the keyboard alone: the arrow keys on a handle, and the two buttons of a row', async () => {
    await openNew();
    await addColor();
    await addColor();
    await expect.poll(codes).toEqual(['#2557D6', '#F2A33A', '#1F9D8B']);
    await row(0).locator('.builder__handle').focus();
    await page.keyboard.press('ArrowDown');
    await expect.poll(codes).toEqual(['#F2A33A', '#2557D6', '#1F9D8B']);
    // The focus went with the color, so the next key moves the same one.
    await page.keyboard.press('ArrowDown');
    await expect.poll(codes).toEqual(['#F2A33A', '#1F9D8B', '#2557D6']);
    await builder.getByRole('button', { name: 'Move Color 3 up', exact: true }).click();
    await expect.poll(codes).toEqual(['#F2A33A', '#2557D6', '#1F9D8B']);
    await expect.poll(() => builder.getByRole('status').filter({ hasText: 'Moved' }).textContent()).toBe('Moved Accent color to position 2 of 3.');
    expect(faults).toEqual([]);
  });

  it('opens a color of the visitor in its row, in the page, where it covers no other row', async () => {
    await openNew();
    await addColor();
    await expect.poll(codes).toEqual(['#2557D6', '#F2A33A']);
    await row(0).locator('.builder__color-open').click();
    const area = await row(0).locator('.cf-color-picker__area').boundingBox();
    const next = await row(1).boundingBox();
    expect(area?.height).toBeGreaterThan(100);
    expect((area?.y ?? 0) + (area?.height ?? 0)).toBeLessThanOrEqual(next?.y ?? 0);
    expect(
      await row(0)
        .getByRole('button', { name: /^Change color/u })
        .count(),
    ).toBe(0);
    await row(0).getByRole('button', { name: 'Close', exact: true }).click();
    expect(await row(0).locator('.builder__color-edit').isVisible()).toBe(false);
    expect(faults).toEqual([]);
  });

  it('sets a color that confection made, is warned when it does not work with the others, and lets confection make it again', async () => {
    await page.goto(`${ORIGIN}/`);
    const heading = samples.locator('#samples-fonts');
    const ink = (): Promise<string> => heading.evaluate((one) => getComputedStyle(one).color);
    const made = await ink();
    await light()
      .getByRole('button', { name: /^Main text, #/u })
      .click();
    await light().getByRole('textbox', { name: 'Main text, light pages' }).fill('#C9CED6');
    await expect.poll(ink).toBe('rgb(201, 206, 214)');
    expect(await light().getByRole('button', { name: 'Main text, #C9CED6, you changed this color' }).locator('.builder__made-mark').isVisible()).toBe(
      true,
    );
    const warning = light().getByRole('button', { name: 'Main text: hard-to-see text or borders' });
    await warning.hover();
    // The tooltip of the library gives its text to the button as its description while it is open.
    await expect
      .poll(() => light().locator('cf-tooltip[open] button').getAttribute('aria-description'))
      .toContain('Main text (#C9CED6) is hard to read on the page background');
    expect(await light().locator('.builder__warn:visible').count()).toBe(1);
    await light().getByRole('button', { name: 'Restore suggested color' }).click();
    await expect.poll(ink).toBe(made);
    await light().getByRole('button', { name: 'Close', exact: true }).click();
    expect(await warning.isVisible()).toBe(false);
    expect(await light().locator('.builder__made--changed').count()).toBe(0);
    expect(faults).toEqual([]);
  });

  it('edits a color that confection made in one panel in the page, which covers no other color', async () => {
    await page.goto(`${ORIGIN}/`);
    const box = light().getByRole('button', { name: /^Main text, #/u });
    await box.click();
    const panel = light().locator('.builder__editor');
    const picker = panel.locator('cf-color-picker');
    const area = await picker.locator('.cf-color-picker__area').boundingBox();
    const boxes = await light()
      .locator('.builder__made-item:visible')
      .evaluateAll((all) => all.map((one) => one.getBoundingClientRect().toJSON()));
    const top = area?.y ?? 0;
    const bottom = top + (area?.height ?? 0);
    // Each box ends above the area or starts under it.
    expect(boxes.filter((one: { top: number; bottom: number }) => one.bottom > top && one.top < bottom)).toEqual([]);
    expect(area?.height).toBeGreaterThan(100);
    expect(await picker.getByRole('button', { name: /^Change color/u }).count()).toBe(0);
    await picker.locator('#hue').focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => box.getAttribute('aria-label')).toContain('you changed this color');
    await panel.getByRole('button', { name: 'Restore suggested color' }).click();
    await panel.getByRole('button', { name: 'Close', exact: true }).click();
    // The engines are busy with each other's tests, and the page may draw the closed panel a moment later.
    await expect.poll(async () => [await panel.isVisible(), await box.evaluate((one) => one === document.activeElement)]).toEqual([false, true]);
    expect(faults).toEqual([]);
  });

  it('shows the colors that a starting theme states without the mark of a changed color, and marks the one that the visitor changes', async () => {
    // The theme Material states the colors of its pages one by one.
    await page.goto(`${ORIGIN}/?theme=material`);
    const page1 = light().getByRole('button', { name: /^Page background, #/u });
    await expect.poll(() => page1.count()).toBe(1);
    const stated = await page1.getAttribute('aria-label');
    expect(stated).not.toContain('you changed');
    expect(await marks()).toBe(0);
    expect(await warnings()).not.toContain('you set');
    await page1.click();
    await light().getByRole('textbox', { name: 'Page background, light pages' }).fill('#30343B');
    await expect.poll(marks).toBe(1);
    await expect.poll(warnings).toContain('on the page background you set (#30343B)');
    await light().getByRole('button', { name: 'Restore suggested color' }).click();
    await expect.poll(marks).toBe(0);
    expect(await page1.getAttribute('aria-label')).toBe(stated);
    await light().getByRole('button', { name: 'Close', exact: true }).click();
    expect(faults).toEqual([]);
    // The tests after this one start from a new brand.
    await page.goto(`${ORIGIN}/`);
  });

  it('has text that can be read in the tool itself', async () => {
    await light()
      .getByRole('button', { name: /^Main text, #/u })
      .click();
    await light().getByRole('textbox', { name: 'Main text, light pages' }).fill('#C9CED6');
    await light().locator('.builder__warn:visible').waitFor();
    await readable(TEXTS);
    await light().getByRole('button', { name: 'Restore suggested color' }).click();
    await light().getByRole('button', { name: 'Close', exact: true }).click();
  });

  it('chooses a font from a list that shows each font in its own letters', async () => {
    const loaded = (): Promise<string[]> =>
      builder
        .locator('body')
        .evaluate(() => [...document.fonts].filter(({ status }) => status === 'loaded').map(({ family }) => family.replaceAll('"', '')));
    expect(await loaded()).not.toContain('Aleo');
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Fonts' }).click();
    const top = (): Promise<number> => samples.locator('#samples-fonts').evaluate((heading) => Math.round(heading.getBoundingClientRect().top));
    // A scrolled page stands at a whole pixel, and the heading may not: the engines round it differently.
    await expect.poll(async () => Math.abs((await top()) - 24)).toBeLessThanOrEqual(1);
    await step('fonts').getByRole('combobox', { name: 'Heading font', exact: true }).click();
    const aleo = builder.getByRole('option', { name: 'Aleo' });
    expect(
      await aleo
        .locator('span')
        .first()
        .evaluate((label) => getComputedStyle(label).fontFamily),
    ).toMatch(/^"?Aleo"?,/u);
    await expect.poll(loaded).toContain('Aleo');
    // Headings may have a font of one width, text may not, and code has no other.
    expect(await builder.getByRole('option', { name: 'Fira Code' }).count()).toBe(1);
    await aleo.click();
    await expect.poll(() => samples.locator('#brand-font-headings').textContent()).toBe('Aleo');
    expect(
      await samples
        .locator('.brand__sample--headings')
        .first()
        .evaluate((sample) => getComputedStyle(sample).fontFamily),
    ).toMatch(/^"?Aleo"?,/u);
    await step('fonts').getByRole('combobox', { name: 'Text font', exact: true }).click();
    await builder.getByRole('option', { name: 'Inter', exact: true }).waitFor();
    expect(await builder.getByRole('option', { name: 'Fira Code' }).count()).toBe(0);
    await page.keyboard.press('Escape');
    expect(faults).toEqual([]);
  });

  it.each(SHAPES)('sees each choice of $label in the samples', async ({ label, choices, unset }) => {
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Shape' }).click();
    const part = samples.locator('.brand__part', { has: samples.locator('#samples-shapes') });
    const pictures: string[] = [];
    // The choice of a new brand comes last, so that every choice changes the brand and the brand ends as it began.
    const ordered = [...choices.filter(({ value }) => value !== unset), ...choices.filter(({ value }) => value === unset)];
    for (const choice of ordered) {
      const before = await sheetOf(samples);
      await step('shapes').getByRole('group', { name: label }).getByRole('radio', { name: choice.label, exact: true }).click();
      await expect.poll(() => sheetOf(samples), { message: choice.label }).not.toBe(before);
      pictures.push(engine === 'chromium' ? (await part.screenshot({ animations: 'disabled' })).toString('base64') : '');
    }
    expect(pictures).toHaveLength(choices.length);
    // Pictures are compared in one engine: the stylesheet above differs in all three, and the three draw it the same way.
    const pairs = engine === 'chromium' ? pictures.map((picture, index) => [picture, pictures.at(index - 1) ?? '']) : [];
    const counts: number[] = [];
    for (const pair of pairs) {
      counts.push(await differing(page, pair));
    }
    expect(Math.min(SEEN + 1, ...counts), label).toBeGreaterThan(SEEN);
    expect(faults).toEqual([]);
  });

  it('chooses a shape with the keyboard, and reads the words of the choices', async () => {
    const chosen = step('shapes').locator('input[name="shape.corners"]:checked');
    await chosen.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => chosen.inputValue()).toBe('8');
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => chosen.inputValue()).toBe('4');
    await readable(SHAPE_TEXTS);
  });

  it('draws the icons with the lines and the corners of the brand', async () => {
    const icons = samples.locator('.brand__icons');
    const counts: number[] = [];
    /** Chooses a shape, waits until the icons differ clearly from a picture, and gives the picture of the icons then. */
    const drawn = async (group: string, choice: string, against: string): Promise<string> => {
      await step('shapes').getByRole('group', { name: group }).getByRole('radio', { name: choice, exact: true }).click();
      let picture = '';
      let count = 0;
      await expect
        .poll(
          async () => {
            picture = (await icons.screenshot({ animations: 'disabled' })).toString('base64');
            count = await differing(page, [against, picture]);
            return count;
          },
          { message: `the icons of ${choice} against those of the choice before` },
        )
        .toBeGreaterThan(SEEN);
      counts.push(count);
      return picture;
    };
    const medium = (await icons.screenshot({ animations: 'disabled' })).toString('base64');
    const thin = await drawn(LINES, 'Thin', medium);
    const thick = await drawn(LINES, 'Thick', thin);
    const slight = await drawn(LINES, 'Medium', thick);
    const square = await drawn(CORNERS, 'Square', slight);
    const round = await drawn(CORNERS, 'Very round', square);
    // The brand ends as it began.
    await drawn(CORNERS, 'Slightly round', round);
    // Thin against thick lines, and square against very round corners: the two differences that a person must see at the size of an icon.
    const [, lines = 0, , , corners = 0] = counts;
    expect([lines > ICON_LINES_SEEN, corners > ICON_CORNERS_SEEN], counts.join(' ')).toEqual([true, true]);
    expect(faults).toEqual([]);
  });

  it('names the brand in the last step, and reads there how to build the library', async () => {
    await step('shapes').getByRole('button', { name: 'Next: Download' }).click();
    await step('download').getByRole('textbox', { name: 'Brand name' }).fill('Blue River');
    await expect.poll(() => step('download').locator('cf-code-block').textContent()).toBe('npx confection build blue-river.json');
    const [file] = await Promise.all([page.waitForEvent('download'), step('download').getByRole('button', { name: 'Download brand file' }).click()]);
    expect(file.suggestedFilename()).toBe('blue-river.json');
    expect(JSON.parse(fs.readFileSync(await file.path(), 'utf8'))).toMatchObject({ name: 'Blue River', type: { headings: { family: 'Aleo' } } });
    await builder.getByRole('tab', { name: 'Sample app' }).click();
    await builder.frameLocator('#preview').getByRole('button', { name: 'New order' }).waitFor({ state: 'visible' });
    expect(faults).toEqual([]);
  });

  it('opens a brand file, shows it without a setting that is wrong, and names that setting', async () => {
    await open('{"name":"Lake","color":{"seeds":{"from":"keys","keys":[{"hex":"#7A1F5C"}]}},"shape":{"corners":5}}');
    // The brand was downloaded in the step before, so nothing is lost and the builder does not ask.
    const problem = builder.locator('#problems');
    await problem.waitFor({ state: 'visible' });
    expect(await problem.innerText()).toContain('shape.corners');
    await builder.getByRole('tab', { name: 'Samples' }).click();
    const button = samples.getByRole('button', { name: 'Main button' });
    await expect.poll(() => button.evaluate((one) => getComputedStyle(one).backgroundImage)).toContain('rgb(122, 31, 92)');
    await open('{"name":"Lake","shape":{"corners":8}}');
    await problem.waitFor({ state: 'hidden' });
    await builder.getByRole('tab', { name: 'Brand file' }).click();
    await expect.poll(() => builder.getByRole('textbox', { name: 'Brand file' }).inputValue()).toContain('"corners": 8');
    expect(faults).toEqual([]);
  });

  it('fits a phone: nothing is cut off, and the brand stays in view above the step', async () => {
    await page.goto(`${ORIGIN}/phone`);
    await builder.locator('#builder:not([hidden])').waitFor();
    const [wide, room] = await builder.locator('html').evaluate((root) => [root.scrollWidth, root.clientWidth]);
    expect(wide).toBeLessThanOrEqual(room ?? 0);
    const boxes = await Promise.all(['.builder__result', '.builder__question:visible'].map((part) => builder.locator(part).first().boundingBox()));
    expect((boxes[0]?.y ?? 0) + (boxes[0]?.height ?? 0)).toBeLessThanOrEqual(boxes[1]?.y ?? 0);
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Shape' }).click();
    await step('shapes').getByRole('radio', { name: 'Thick', exact: true }).click();
    const [result, tile] = await Promise.all(
      ['.builder__result', '#step-shapes .builder__tile:has(input:checked) >> nth=1'].map((part) => builder.locator(part).first().boundingBox()),
    );
    expect(result?.y).toBeGreaterThanOrEqual(0);
    expect((result?.y ?? 0) + (result?.height ?? 0)).toBeLessThanOrEqual(tile?.y ?? 0);
    expect(faults).toEqual([]);
  });
});
