// The measure of the room that a sample needs: every part that shows outside the sample counts, and nothing that a scrolling box cuts off.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, inject, it } from 'vitest';
import { launch } from '../library-tests/engines.ts';
import { roomNeeded } from './room.ts';

const PART = 'position: absolute; left: 0; top: 0; width: 900px; height: 20px';
const SCROLLS = 'overflow-x: auto; width: 200px';

describe('the room that a sample needs on the right', () => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(inject('engine'));
    page = await browser.newPage({ viewport: { width: 500, height: 300 } });
  });
  afterAll(() => browser.close());

  const right = async (html: string): Promise<number> => {
    await page.setContent(`<!doctype html><body style="margin: 0"><section style="position: relative; height: 100px">${html}</section>`);
    return page.evaluate<number>(`(${roomNeeded.toString()})(document.querySelector('section')).right`);
  };

  it('counts a part that sticks out of the sample', async () => {
    expect(await right(`<div style="${PART}"></div>`)).toBe(400);
  });

  it('leaves out what a scrolling box around the part cuts off', async () => {
    expect(await right(`<div style="${SCROLLS}"><div style="position: relative; height: 20px"><div style="${PART}"></div></div></div>`)).toBe(0);
  });

  it('counts a scrolling box that sticks out itself', async () => {
    const box = `position: relative; margin-left: 400px; ${SCROLLS}; height: 20px`;
    expect(await right(`<div style="${box}"><div style="${PART}"></div></div>`)).toBe(100);
  });

  it('counts a part that is placed against something outside the scrolling box, and one fixed to the window', async () => {
    expect(await right(`<div style="${SCROLLS}"><div style="${PART}"></div></div>`)).toBe(400);
    expect(await right(`<div style="position: relative; ${SCROLLS}"><div style="${PART}; position: fixed"></div></div>`)).toBe(400);
  });
});
