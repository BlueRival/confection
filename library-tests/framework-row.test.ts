// The row of frameworks on the project page: it slides without an end, a screen reader reads each name once, and it pauses while the visitor holds it.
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

const slideOf = (page: Page): Promise<{ state: string; time: number; step: number }> =>
  page.locator('.confection-frameworks-track').evaluate((track) => {
    const [animation] = track.getAnimations();
    return {
      state: animation?.playState ?? 'none',
      time: Number(animation?.currentTime) % 48_000,
      step: track.getBoundingClientRect().width / track.children.length,
    };
  });
const stateOf = async (page: Page): Promise<string> => (await slideOf(page)).state;
const timeOf = async (page: Page): Promise<number> => (await slideOf(page)).time;
const stepOf = async (page: Page): Promise<number> => (await slideOf(page)).step;

describe.each(ENGINE_NAMES)('the row of frameworks in %s', (engine) => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  afterAll(() => browser.close());

  const open = async (reducedMotion: 'reduce' | 'no-preference', width = 1200, now?: number): Promise<Page> => {
    const page = await browser.newPage({ reducedMotion, viewport: { width, height: 400 } });
    await page.setContent(DOCUMENT);
    if (now !== undefined) {
      await page.evaluate((time) => {
        Date.now = () => time;
      }, now);
    }
    await page.addScriptTag({ content: read('public', 'frameworks.js') });
    return page;
  };

  it('slides, starts again without a jump, and fills a wide window all the time', async () => {
    const page = await open('no-preference', 2560);
    await page.locator('.confection-frameworks-track').evaluate((track) => {
      for (const animation of track.getAnimations()) {
        animation.currentTime = 0;
      }
    });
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

  it('is read once, and has no button', async () => {
    const page = await open('no-preference');
    expect(await page.getByRole('listitem').count()).toBe(9);
    expect(await page.getByRole('button').count()).toBe(0);
    await page.close();
  });

  it('pauses while it is pressed, moves with the pointer, and goes on when it is let go', async () => {
    const page = await open('no-preference');
    await page.mouse.move(600, 60);
    expect(await stateOf(page)).toBe('running');
    await page.mouse.down();
    expect(await stateOf(page)).toBe('paused');
    const before = await timeOf(page);
    await page.mouse.move(500, 60);
    const step = await stepOf(page);
    const moved = ((((await timeOf(page)) - before + 48_000) % 48_000) * step) / 48_000;
    expect(Math.abs(moved - 100)).toBeLessThan(5);
    await page.mouse.up();
    expect(await stateOf(page)).toBe('running');
    expect(page.context().pages()).toHaveLength(1);
    await page.close();
  });

  it('pauses while it is scrolled sideways, and goes on after that', async () => {
    const page = await open('no-preference');
    await page.mouse.move(600, 60);
    // The page notes the state at the scroll itself: the pause after it is too short for a busy machine to look at from outside.
    await page.evaluate(() => {
      addEventListener('wheel', () => {
        const [animation] = document.querySelector('.confection-frameworks-track')?.getAnimations() ?? [];
        document.body.dataset['scrolled'] = animation?.playState;
      });
    });
    await page.mouse.wheel(80, 0);
    await expect.poll(() => page.evaluate(() => document.body.dataset['scrolled'])).toBe('paused');
    await expect.poll(() => stateOf(page)).toBe('running');
    expect(await stateOf(page)).toBe('running');
    await page.close();
  });

  it('starts at another place on each load, taken from the clock', async () => {
    const starts = await Promise.all(
      [1_798_000_000, 1_798_000_001, 1_798_000_002].map(async (seconds) => {
        const page = await open('no-preference', 1200, seconds * 1000);
        const start = await timeOf(page);
        await page.close();
        return start;
      }),
    );
    const [first = 0, second = 0, third = 0] = starts;
    expect(Math.min(Math.abs(first - second), Math.abs(second - third), Math.abs(first - third))).toBeGreaterThan(5000);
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
    await page.keyboard.press('Tab');
    for (const link of await page.getByRole('link').all()) {
      await link.focus();
      expect(await stateOf(page)).toBe('paused');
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
