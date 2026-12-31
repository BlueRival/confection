// The brand builder of the website in each engine: what a pointer, the keyboard, a list, a font, a download and the size of the window do there.
import fs from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { newVisitor, ORIGIN } from './brand-builder-visitor.ts';
import type { Visitor } from './brand-builder-visitor.ts';
import { ENGINE_NAMES } from './engines.ts';

describe.each(ENGINE_NAMES)('a visitor of the brand builder in %s', (engine) => {
  let visitor: Visitor;
  beforeAll(async () => {
    visitor = await newVisitor(engine);
  });
  afterAll(() => visitor.browser.close());

  it('closes an open list for a press on the samples and for a press on the page around the builder', async () => {
    const { page, builder, samples, faults } = visitor;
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
    const { page, builder, faults, row } = visitor;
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

  it('sorts the colors by dragging a handle, and the samples follow: the first color is the main one', async () => {
    const { page, samples, faults, openNew, row, codes, addColor } = visitor;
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
    const { page, builder, faults, openNew, row, codes, addColor } = visitor;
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
    const { faults, openNew, row, codes, addColor } = visitor;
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
    const { page, samples, faults, light } = visitor;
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
    const { page, faults, light } = visitor;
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

  it('chooses a font from a list that shows each font in its own letters', async () => {
    const { page, builder, samples, faults, step } = visitor;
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

  it('chooses a shape with the keyboard', async () => {
    const { page, builder, step } = visitor;
    await builder.getByRole('navigation', { name: 'Steps' }).getByRole('button', { name: 'Shape' }).click();
    const chosen = step('shapes').locator('input[name="shape.corners"]:checked');
    await chosen.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => chosen.inputValue()).toBe('8');
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => chosen.inputValue()).toBe('4');
  });

  it('names the brand in the last step, and reads there how to build the library', async () => {
    const { page, builder, faults, step } = visitor;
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

  it('fits a phone: nothing is cut off, and the brand stays in view above the step', async () => {
    const { page, builder, faults, step } = visitor;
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
