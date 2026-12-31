// The brand builder of the website: a visitor sees each choice in the sample components, and the brand file holds it. One engine is enough here: what the
// engines do differently is in brand-builder-engines.test.ts.
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import type { FrameLocator, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { SHAPES } from '../builder/site-demo/brand-builder/shapes.ts';
import { stockTextOf } from '../builder/site-demo/brand-builder/stock-text.ts';
import { newVisitor, ORIGIN, PAGES } from './brand-builder-visitor.ts';
import type { Visitor } from './brand-builder-visitor.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const LIBRARY = path.join(PAGES, 'brand-builder', 'public', 'library');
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

describe('a visitor of the brand builder', () => {
  let visitor: Visitor;
  beforeAll(async () => {
    visitor = await newVisitor('chromium');
  });
  afterAll(() => visitor.browser.close());

  it('changes the main color of the theme of the address and downloads its brand file', async () => {
    const { page, builder, samples, faults, row } = visitor;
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

  it('uses a second color for the accent button, a purple and a second blue too, and says under each color what the pages use it for', async () => {
    const { page, builder, samples, faults, row, addColor } = visitor;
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
    const { builder, faults, shadeOf, openNew, row, codes, addColor } = visitor;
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

  it('shows the colors that a starting theme states without the mark of a changed color, and marks the one that the visitor changes', async () => {
    const { page, faults, light, marks, warnings } = visitor;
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
    const { builder, light, readable } = visitor;
    await light()
      .getByRole('button', { name: /^Main text, #/u })
      .click();
    await light().getByRole('textbox', { name: 'Main text, light pages' }).fill('#C9CED6');
    await light().locator('.builder__warn:visible').waitFor();
    await readable(TEXTS);
    await light().getByRole('button', { name: 'Restore suggested color' }).click();
    await light().getByRole('button', { name: 'Close', exact: true }).click();
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Shape' }).click();
    await readable(SHAPE_TEXTS);
  });

  it.each(SHAPES)('sees each choice of $label in the samples', async ({ label, choices, unset }) => {
    const { page, builder, samples, faults, step } = visitor;
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Shape' }).click();
    const part = samples.locator('.brand__part', { has: samples.locator('#samples-shapes') });
    const pictures: string[] = [];
    // The choice of a new brand comes last, so that every choice changes the brand and the brand ends as it began.
    const ordered = [...choices.filter(({ value }) => value !== unset), ...choices.filter(({ value }) => value === unset)];
    for (const choice of ordered) {
      const before = await sheetOf(samples);
      await step('shapes').getByRole('group', { name: label }).getByRole('radio', { name: choice.label, exact: true }).click();
      await expect.poll(() => sheetOf(samples), { message: choice.label }).not.toBe(before);
      pictures.push((await part.screenshot({ animations: 'disabled' })).toString('base64'));
    }
    expect(pictures).toHaveLength(choices.length);
    const counts: number[] = [];
    for (const [index, picture] of pictures.entries()) {
      counts.push(await differing(page, [picture, pictures.at(index - 1) ?? '']));
    }
    expect(Math.min(...counts), label).toBeGreaterThan(SEEN);
    expect(faults).toEqual([]);
  });

  it('draws the icons with the lines and the corners of the brand', async () => {
    const { page, samples, faults, step } = visitor;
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

  it('opens a brand file, shows it without a setting that is wrong, and names that setting', async () => {
    const { builder, samples, faults, openNew, open } = visitor;
    // A new brand has nothing to lose, so the builder does not ask.
    await openNew();
    await open('{"name":"Lake","color":{"seeds":{"from":"keys","keys":[{"hex":"#7A1F5C"}]}},"shape":{"corners":5}}');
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
});
