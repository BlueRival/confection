// The gauge in a narrow place, in each engine: its number, the name of the band and the labels keep clear of the arc and stay inside the box.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-gauge`;
const WIDTHS = [160, 190, 240, 360] as const;
const SETTINGS = {
  format: 'percent',
  value: 82,
  bands: [
    { from: 0, to: 70, label: 'On track', tone: 'good' },
    { from: 70, to: 90, label: 'Watch', tone: 'caution' },
    { from: 90, to: 100, label: 'Over', tone: 'bad' },
  ],
};

/** Every text of a gauge that touches the arc, another text or the edge of the drawing. */
const faultsAt = (page: Page, width: number): Promise<readonly string[]> =>
  page.locator(`#w${width} ${TAG}`).evaluate((host) => {
    const root = host.shadowRoot ?? host;
    const bands = [...root.querySelectorAll<SVGPathElement>('.cf-gauge__band, [class*="-gauge__band--"]')];
    const outer = host.getBoundingClientRect();
    const texts = [...root.querySelectorAll<SVGTextElement>('svg text')].map((text) => {
      const { x, y, width: across, height } = text.getBBox();
      // The box of a line holds space above the figures and below the baseline.
      return { text, name: text.textContent, x0: x, x1: x + across, y0: y + height * 0.22, y1: y + height * 0.8, side: text.getBoundingClientRect() };
    });
    return texts.flatMap((one, index) => {
      const points = Array.from({ length: 11 }, (_, i) => one.x0 + ((one.x1 - one.x0) * i) / 10).flatMap((x) => [
        new DOMPoint(x, one.y0),
        new DOMPoint(x, one.y1),
      ]);
      const onArc = bands.some((band) => points.some((point) => band.isPointInFill(point)));
      const outside = one.side.left < outer.left - 0.5 || one.side.right > outer.right + 0.5;
      const touches = texts.slice(index + 1).some((other) => one.x0 < other.x1 && other.x0 < one.x1 && one.y0 < other.y1 && other.y0 < one.y1);
      return [onArc && 'on the arc', outside && 'outside', touches && 'on another text'].filter(Boolean).map((fault) => `${one.name} ${fault}`);
    });
  });

describe.each(ENGINE_NAMES)('the gauge in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, WIDTHS.map((width) => `<div id="w${width}" style="width: ${width}px"><${TAG}></${TAG}></div>`).join(''));
    await registerLibrary(page, [TAG]);
    await page.locator(TAG).evaluateAll((gauges, settings) => gauges.forEach((gauge) => Object.assign(gauge, settings)), SETTINGS);
    await page
      .locator(`${TAG} svg text`)
      .filter({ hasText: '82%' })
      .nth(WIDTHS.length - 1)
      .waitFor();
  });
  afterAll(() => browser.close());

  it.each(WIDTHS)('keeps its number and labels clear of the arc and inside a box of %d pixels', async (width) => {
    expect(await page.locator(`#w${width} ${TAG} svg text`).count()).toBe(6);
    await expect.poll(() => faultsAt(page, width)).toEqual([]);
  });
});
