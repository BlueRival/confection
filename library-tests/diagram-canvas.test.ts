// The canvas in each engine: nodes in the order of the connectors, a parent in the middle of its children, lanes that share columns, and scrolling.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const tag = (name: string, settings: string, content = ''): string => `<${PREFIX}-${name} ${settings}>${content}</${PREFIX}-${name}>`;
const node = (id: string): string => tag('diagram-node', `id="${id}" label="${id}"`);
const link = (from: string, to: string): string => tag('connector', `id="${from}-${to}" from="${from}" to="${to}"`);
const TREE = node('parent') + node('left') + node('right') + link('parent', 'left') + link('parent', 'right');
const LANES =
  tag('diagram-group', 'id="upper" label="Upper"', node('first') + node('third')) +
  tag('diagram-group', 'id="lower" label="A lane with a long name"', node('second') + node('fourth')) +
  link('first', 'second') +
  link('second', 'third') +
  link('third', 'fourth');
const BODY =
  tag('diagram-canvas', 'id="tree" direction="down"', TREE) +
  tag('diagram-canvas', 'id="lanes" lanes', LANES) +
  `<div style="width: 300px">${tag('diagram-canvas', 'id="narrow" label="Narrow"', node('one') + node('two') + node('three') + link('one', 'two') + link('two', 'three'))}</div>` +
  `<div dir="rtl">${tag('diagram-canvas', '', node('start') + node('end') + link('start', 'end'))}</div>`;

interface Box {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  readonly middle: number;
}

describe.each(ENGINE_NAMES)('a diagram canvas in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(
      page,
      ['diagram-canvas', 'diagram-group', 'diagram-node', 'connector'].map((name) => `${PREFIX}-${name}`),
    );
    await page.locator('#start-end [part="line"]').waitFor({ state: 'attached' });
  });
  afterAll(() => browser.close());

  const boxOf = (id: string): Promise<Box> =>
    page.locator(`#${id}`).evaluate((one) => {
      const { left, right, top, bottom } = one.getBoundingClientRect();
      return { left, right, top, bottom, middle: (left + right) / 2 };
    });
  const boxesOf = async (...ids: string[]): Promise<Box[]> => Promise.all(ids.map(boxOf));

  it('has the children below their parent, which lies in the middle of them', async () => {
    const [parent, left, right] = await boxesOf('parent', 'left', 'right');
    expect(left?.top).toBeGreaterThan(parent?.bottom ?? 0);
    expect(left?.top).toBe(right?.top);
    expect(parent?.middle).toBeCloseTo(((left?.left ?? 0) + (right?.right ?? 0)) / 2, 0);
  });

  it('has each step of a lane further on than the step before it in any lane', async () => {
    const [first, second, third, fourth, upper, lower] = await boxesOf('first', 'second', 'third', 'fourth', 'upper', 'lower');
    expect(second?.left).toBeGreaterThan(first?.right ?? 0);
    expect(third?.left).toBeGreaterThan(second?.right ?? 0);
    expect(fourth?.left).toBeGreaterThan(third?.right ?? 0);
    expect([upper?.left, upper?.right]).toEqual([lower?.left, lower?.right]);
    expect(second?.top).toBeGreaterThanOrEqual(lower?.top ?? 0);
  });

  it('runs from right to left in a page that is written so', async () => {
    const [start, end] = await boxesOf('start', 'end');
    expect(end?.right).toBeLessThan(start?.left ?? 0);
  });

  it('scrolls where it is wider than the page, and only then is a stop of the Tab key', async () => {
    const base = (id: string): Promise<string | null> => page.locator(`#${id} [part="base"]`).first().getAttribute('tabindex');
    await expect.poll(() => base('narrow')).toBe('0');
    expect(await base('tree')).toBeNull();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });

  it('leaves the text of its content where it was', async () => {
    expect(
      await page
        .locator('#lower [part="label"]')
        .first()
        .evaluate((label) => getComputedStyle(label).textAlign),
    ).toBe('start');
  });
});
