// The sequence diagram in each engine: messages lie below each other between the lines of their two participants, and a label keeps clear of the lines.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const tag = (name: string, settings: string, content = ''): string => `<${PREFIX}-${name} ${settings}>${content}</${PREFIX}-${name}>`;
const person = (id: string): string => tag('diagram-node', `id="${id}" label="${id}"`);
const message = (id: string, from: string, to: string, more = ''): string =>
  tag('connector', `id="${id}" from="${from}" to="${to}" label="A label of some length" ${more}`);
const BODY =
  tag(
    'sequence-diagram',
    'id="calls"',
    person('first') +
      person('second') +
      person('third') +
      message('ask', 'first', 'second') +
      message('far', 'first', 'third') +
      message('self', 'third', 'third') +
      message('answer', 'second', 'first', 'line="dashed"'),
  ) +
  `<div dir="rtl">${tag('sequence-diagram', '', person('start') + person('end') + message('turn', 'start', 'end') + message('again', 'start', 'start'))}</div>` +
  `<div style="width: 300px">${tag('sequence-diagram', 'id="narrow"', person('one') + person('two') + message('hello', 'one', 'two'))}</div>`;

/** How exact the edges of a line are, in px: an engine counts a part of the width of the line in. */
const NEAR = 5;
const stopOf = (page: Page, id: string): Promise<string | null> => page.locator(`#${id} [part="base"]`).first().getAttribute('tabindex');

interface Box {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  readonly middle: number;
}

describe.each(ENGINE_NAMES)('a sequence diagram in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(
      page,
      ['sequence-diagram', 'diagram-node', 'connector'].map((name) => `${PREFIX}-${name}`),
    );
    await page.locator('#hello [part="line"]').waitFor({ state: 'attached' });
  });
  afterAll(() => browser.close());

  const boxOf = (selector: string): Promise<Box> =>
    page.locator(selector).evaluate((one) => {
      const { left, right, top, bottom } = one.getBoundingClientRect();
      return { left, right, top, bottom, middle: (left + right) / 2 };
    });
  const lineOf = (id: string): Promise<Box> => boxOf(`#${id} [part="line"]`);

  it('draws each message between the lines of its two ends, one below the other', async () => {
    const [first, second, third, ask, far] = await Promise.all([boxOf('#first'), boxOf('#second'), boxOf('#third'), lineOf('ask'), lineOf('far')]);
    // The line of a busy participant is a bar, and a message stops at its edge.
    expect(Math.abs(ask.left - first.middle)).toBeLessThan(NEAR);
    expect(Math.abs(ask.right - second.middle)).toBeLessThan(5 + NEAR);
    expect(Math.abs(far.right - third.middle)).toBeLessThan(NEAR);
    expect(ask.top).toBeGreaterThan(first.bottom);
    expect(far.top).toBeGreaterThan(ask.bottom);
  });

  it('keeps a label clear of the lines of the participants', async () => {
    const [first, second, third, label] = await Promise.all([boxOf('#first'), boxOf('#second'), boxOf('#third'), boxOf('#far [part="label"]')]);
    for (const { middle } of [first, second, third]) {
      expect(label.right < middle || label.left > middle).toBe(true);
    }
  });

  it('draws a message to the sender beside its line, inside the diagram', async () => {
    const [third, self, label, drawing] = await Promise.all([
      boxOf('#third'),
      lineOf('self'),
      boxOf('#self [part="label"]'),
      boxOf('#calls [part="drawing"]'),
    ]);
    expect(self.left).toBeGreaterThanOrEqual(third.middle - NEAR);
    expect(label.left).toBeGreaterThan(self.right);
    expect(label.right).toBeLessThanOrEqual(drawing.right + 16);
  });

  it('runs from right to left in a page that is written so', async () => {
    const [start, end, turn, again] = await Promise.all([boxOf('#start'), boxOf('#end'), lineOf('turn'), lineOf('again')]);
    expect(turn.right).toBeLessThanOrEqual(start.middle + NEAR);
    expect(turn.left).toBeGreaterThanOrEqual(end.middle - NEAR);
    expect(again.right).toBeLessThanOrEqual(start.middle + NEAR);
  });

  it('scrolls where it is wider than the page, and only then is a stop of the Tab key', async () => {
    await expect.poll(() => stopOf(page, 'narrow')).toBe('0');
    expect(await stopOf(page, 'calls')).toBeNull();
  });

  it('draws a message again when its place in time changes', async () => {
    const before = await lineOf('ask');
    await page.locator('#calls').evaluate((diagram) => diagram.append(...diagram.querySelectorAll('#ask')));
    await expect.poll(async () => (await lineOf('ask')).top).toBeGreaterThan(before.top);
  });
});
