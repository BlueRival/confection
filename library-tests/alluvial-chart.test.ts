// The alluvial chart in each engine: no name is cut off at the edge or lies on another, and a flow is read with the pointer and the keyboard.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { samples } from '../src/components/data-visualization/alluvial-chart/alluvial-chart.samples.ts';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-alluvial-chart`;
const BODY = samples.map((_, i) => `<${TAG} id="chart-${i}"></${TAG}>`).join('');

/** Firefox gives the box of a text 3 px more on each side than the text takes, and a part of a pixel in rounding. */
const SLACK = 3.5;

describe.each(ENGINE_NAMES)('the alluvial chart in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [TAG]);
    await page.evaluate(
      (json: string) => {
        const settings: object[] = JSON.parse(json);
        settings.forEach((one, i) => Object.assign(document.getElementById(`chart-${i}`) ?? {}, one));
      },
      JSON.stringify(samples.map((sample) => sample.settings ?? {})),
    );
    await page.locator('#chart-2 svg path').nth(3).waitFor();
  });
  afterAll(() => browser.close());

  it.each([1100, 700, 340])('shows every name whole inside the chart, clear of the others, at %i px', async (width) => {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.locator('#chart-0 svg').evaluate((svg) => svg.clientWidth <= document.body.clientWidth)).toBe(true);
    const faults = await page.locator('svg').evaluateAll(
      (drawings, slack) =>
        drawings.flatMap((svg) => {
          const edge = svg.getBoundingClientRect();
          const boxes = [...svg.querySelectorAll('text')].map((text) => {
            const { left, right, top, bottom } = text.getBoundingClientRect();
            return { text: text.textContent, left: left + slack, right: right - slack, top: top + slack, bottom: bottom - slack };
          });
          const outside = boxes.filter((box) => box.left < edge.left || box.right > edge.right || box.bottom > edge.bottom);
          const touching = boxes.filter((a, i) =>
            boxes.slice(i + 1).some((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom),
          );
          return [...outside, ...touching].map(({ text }) => text);
        }),
      SLACK,
    );
    expect(faults).toEqual([]);
  });

  it('reads the flow under the pointer, and the next one with an arrow key', async () => {
    await page.setViewportSize({ width: 900, height: 900 });
    const chart = page.locator('#chart-2');
    await chart.locator('svg path').first().hover();
    await expect.poll(() => chart.locator('[part="tooltip"]').innerText()).toMatch(/130\s+Phone to Billing, 100% of Phone/u);
    await chart.locator('[part="plot"]').press('ArrowRight');
    await expect.poll(() => chart.locator('[part="tooltip"]').innerText()).toMatch(/420\s+Email to Billing, 61.8% of Email/u);
  });
});
