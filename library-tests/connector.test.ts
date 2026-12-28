// The connector in each engine: it reaches both of its ends, goes around what is in the way, follows an end that moves, and lets clicks through.
import fs from 'node:fs';
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const LINK = `${readPrefix()}-connector`;
const box = (id: string, left: number, top: number): string =>
  `<button id="${id}" style="position: absolute; left: ${left}px; top: ${top}px; width: 100px; height: 40px">${id}</button>`;
const BODY = `<div id="area" style="position: relative; width: 800px; height: 500px">
  ${box('one', 40, 40)}${box('wall', 300, 40)}${box('two', 560, 40)}${box('three', 40, 300)}
  <${LINK} id="around" from="one" to="two" step="1" label="Around"></${LINK}>
  <${LINK} id="near" from="one" to="wall" line="dashed" step="2"></${LINK}>
  <${LINK} id="down" from="one" to="three" line="dotted" state="broken"></${LINK}>
</div>`;

// A font with narrow letters, which comes after the drawing.
const LATE_FONT = fs
  .readFileSync(new URL('../builder/stock/fonts/archivo-narrow/archivo-narrow-normal-400-700-latin.woff2', import.meta.url))
  .toString('base64');

interface Place {
  readonly x: number;
  readonly y: number;
}

describe.each(ENGINE_NAMES)('a connector in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, [LINK]);
    await page.locator('#down [part="line"]').waitFor({ state: 'attached' });
  });
  afterAll(() => browser.close());

  /** Points along the line of a connector, on the page of its area. */
  const along = (id: string): Promise<Place[]> =>
    page.locator(`#${id} [part="line"]`).evaluate((line) => {
      const path = line as SVGPathElement;
      const length = path.getTotalLength();
      return Array.from({ length: 101 }, (_, index) => {
        const { x, y } = path.getPointAtLength((length * index) / 100);
        return { x: Math.round(x), y: Math.round(y) };
      });
    });

  /** Where the connector from one to three ends. */
  const endOf = async (): Promise<Place | undefined> => (await along('down')).at(-1);

  it('goes from the side of one element to the side of the other, and around the one between them', async () => {
    const places = await along('around');
    const [first, last] = [places[0], places.at(-1)];
    expect(first?.x === 90 || first?.y === 60).toBe(true);
    expect(last?.x === 610 || last?.y === 60).toBe(true);
    expect(places.filter(({ x, y }) => x > 295 && x < 405 && y > 35 && y < 85)).toEqual([]);
    expect(places.every(({ x, y }) => x >= 0 && y >= 0)).toBe(true);
  });

  it('follows an element that moves, by a style, by a transform, and because another element grows', async () => {
    expect(await endOf()).toEqual({ x: 90, y: 300 });
    await page.locator('#three').evaluate((three) => Object.assign(three.style, { top: '340px' }));
    await expect.poll(endOf).toEqual({ x: 90, y: 340 });
    await page.locator('#three').evaluate((three) => Object.assign(three.style, { transform: 'translateY(30px)' }));
    await expect.poll(endOf).toEqual({ x: 90, y: 370 });
    await page.locator('#three').evaluate((three) => Object.assign(three.style, { height: '60px', transform: '', top: '300px' }));
    await expect.poll(endOf).toEqual({ x: 90, y: 300 });
  });

  it('is one image with a sentence for a screen reader, and lets a click through to what lies under it', async () => {
    expect(await page.getByRole('img', { name: 'Step 2, one to wall' }).count()).toBe(1);
    expect(await page.getByRole('img', { name: 'one to three, Broken' }).count()).toBe(1);
    for (const id of ['one', 'wall', 'two', 'three']) {
      await page.locator(`#${id}`).click({ timeout: 2000 });
    }
  });

  it('has its line cut out around the label, so the label reads on any background', async () => {
    const [text, mask] = await page
      .locator('#around')
      .evaluate((host) => ['[part="label"]', 'mask text'].map((selector) => host.shadowRoot?.querySelector(selector)?.getAttribute('x')));
    expect(text).toBe(mask);
    expect(await page.locator('#around g[mask]').getAttribute('mask')).toBe('url(#gap)');
  });

  it('keeps the step and the label side by side when the font of the label comes late', async () => {
    /** The width of the label, and the space between it and the step before it. */
    const labelAndSpace = (): Promise<readonly [width: number, space: number]> =>
      page.locator('#around').evaluate((host) => {
        const [step, label] = ['[part="step"] circle', '[part="label"]'].map((part) => host.shadowRoot?.querySelector(part)?.getBoundingClientRect());
        return [label?.width ?? 0, (label?.left ?? 0) - (step?.right ?? 0)];
      });
    const [before] = await labelAndSpace();
    await page.evaluate(
      ([font = '']) => {
        const style = document.createElement('style');
        style.textContent = `@font-face { font-family: Late; src: url(data:font/woff2;base64,${font}); }`;
        document.head.append(style);
        document.getElementById('around')?.style.setProperty('--cf-type-label-sm-font-family', 'Late, monospace');
      },
      [LATE_FONT],
    );
    await expect.poll(async () => (await labelAndSpace())[0] < before - 2).toBe(true);
    await expect.poll(async () => Math.abs((await labelAndSpace())[1] - 6) < 1.5).toBe(true);
  });

  it('draws 60 connectors between 40 elements in less than 200 ms', async () => {
    const spent = await page.evaluate(
      async ([tag = '']) => {
        const area = document.createElement('div');
        area.style.cssText = 'position: relative; width: 1600px; height: 1000px';
        const boxes = Array.from({ length: 40 }, (_, n) => {
          const left = (n % 8) * 200;
          const top = Math.floor(n / 8) * 200;
          return `<i id="n${n}" style="position: absolute; left: ${left}px; top: ${top}px; width: 100px; height: 60px"></i>`;
        });
        const links = Array.from({ length: 60 }, (_, n) => `<${tag} from="n${n % 40}" to="n${(n * 7 + 3) % 40}"></${tag}>`);
        document.body.append(area);
        area.innerHTML = boxes.join('') + links.join('');
        while ([...area.querySelectorAll(tag)].some((link) => !link.shadowRoot?.querySelector('path'))) {
          await new Promise(requestAnimationFrame);
        }
        await new Promise(requestAnimationFrame);
        // More drawings of all of them, alone: from the change to the end of the frame that draws. The fastest counts, because another program can hold up any one.
        const last = area.querySelector(tag);
        const times: number[] = [];
        for (const end of ['n39', 'n12', 'n25', 'n31', 'n18']) {
          const from = performance.now();
          last?.setAttribute('to', end);
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
          times.push(performance.now() - from);
        }
        area.remove();
        return Math.min(...times);
      },
      [LINK],
    );
    expect(spent).toBeLessThan(200);
  });
});
