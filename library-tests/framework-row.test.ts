// The row of frameworks on the project page: it slides without an end, a screen reader reads each name once, and the visitor can stop it.
import fs from 'node:fs';
import path from 'node:path';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';

const SITE = path.resolve(import.meta.dirname, '..', 'site');
const read = (...parts: string[]): string => fs.readFileSync(path.join(SITE, ...parts), 'utf8');
const [ROW = ''] = /<div class="confection-frameworks"[\s\S]*?<\/div>/u.exec(read('pages', 'overview', 'overview.md')) ?? [];
const DOCUMENT = `<!doctype html><style>${read('public', 'theme.css').replaceAll(/@font-face \{[^}]*\}/gu, '')}</style>${ROW}`;

const placeOf = (page: Page): Promise<number> =>
  page
    .locator('.confection-frameworks-row')
    .first()
    .evaluate((row) => row.getBoundingClientRect().x);

describe.each(ENGINE_NAMES)('the row of frameworks in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (reducedMotion: 'reduce' | 'no-preference', width = 1200): Promise<Page> => {
    const page = await browser.newPage({ reducedMotion, viewport: { width, height: 400 } });
    await page.setContent(DOCUMENT);
    await page.addScriptTag({ content: read('public', 'frameworks.js') });
    return page;
  };

  it('slides, starts again without a jump, and fills a wide window all the time', async () => {
    const page = await open('no-preference', 2560);
    const before = await placeOf(page);
    await expect.poll(() => placeOf(page)).toBeLessThan(before);
    const { shift, step, rest } = await page.locator('.confection-frameworks-track').evaluate((track) => {
      const [animation] = track.getAnimations();
      if (animation === undefined) {
        throw new Error('The row does not slide.');
      }
      const [first, second] = [...track.children].map((row) => row.getBoundingClientRect());
      animation.pause();
      animation.currentTime = 0;
      const start = track.getBoundingClientRect().x;
      animation.currentTime = Number(animation.effect?.getComputedTiming().duration) - 0.001;
      const end = track.getBoundingClientRect();
      return { shift: start - end.x, step: (second?.x ?? 0) - (first?.x ?? 0), rest: end.right };
    });
    expect(Math.abs(shift - step)).toBeLessThan(1);
    expect(rest).toBeGreaterThan(2560);
    await page.close();
  });

  it('is read once, and stops with its button', async () => {
    const page = await open('no-preference');
    expect(await page.getByRole('listitem').count()).toBe(9);
    const button = page.getByRole('button', { name: 'Pause' });
    await button.click();
    expect(await button.getAttribute('aria-pressed')).toBe('true');
    const state = (): Promise<string> => page.locator('.confection-frameworks-track').evaluate((track) => getComputedStyle(track).animationPlayState);
    await page.mouse.move(600, 390);
    expect(await state()).toBe('paused');
    await button.click();
    await page.mouse.move(600, 390);
    expect(await state()).toBe('running');
    await page.close();
  });

  it('has a link to the home page of each framework', async () => {
    const page = await open('no-preference');
    const links = await page.locator('.confection-frameworks-row a').evaluateAll((all) => all.map((link) => link.getAttribute('href') ?? ''));
    expect(links).toHaveLength(36);
    expect(links.every((href) => href.startsWith('https://'))).toBe(true);
    expect(new Set(links).size).toBe(9);
    expect(await page.getByRole('link').count()).toBe(9);
    await page.close();
  });

  it('shows the link that the keyboard is on, and leaves the links of the copies out', async () => {
    const page = await open('no-preference', 600);
    await page.locator('.confection-frameworks-track').evaluate((track) => {
      for (const animation of track.getAnimations()) {
        animation.currentTime = 20_000;
      }
    });
    await page.getByRole('button', { name: 'Pause' }).press('Shift');
    for (const link of await page.getByRole('link').all()) {
      await link.focus();
      const { left, right } = await link.evaluate((one) => one.getBoundingClientRect());
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeLessThanOrEqual(600);
    }
    expect(await page.locator('[aria-hidden] a:not([tabindex="-1"])').count()).toBe(0);
    await page.close();
  });

  it('stands still for a visitor who asked for less motion, and fits a phone', async () => {
    const page = await open('reduce', 360);
    expect(await page.getByRole('button').count()).toBe(0);
    expect(await page.locator('.confection-frameworks-row').count()).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    await page.close();
  });
});
