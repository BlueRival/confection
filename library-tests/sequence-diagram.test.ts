// The sequence diagram in each engine: messages lie below each other between the lines of their two participants, and a label keeps clear of the lines.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { DiagramData, DiagramLink, DiagramNode } from '../src/shared/diagram/diagram-data.ts';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const tag = (name: string, settings: string, content = ''): string => `<${PREFIX}-${name} ${settings}>${content}</${PREFIX}-${name}>`;
const BODY =
  tag('sequence-diagram', 'id="calls"') +
  `<div dir="rtl">${tag('sequence-diagram', 'id="turned"')}</div><div style="width: 300px">${tag('sequence-diagram', 'id="narrow"')}</div>`;
const nodes = (...ids: string[]): DiagramNode[] => ids.map((id) => ({ id, label: id }));
const message = (from: string, to: string, more: Partial<DiagramLink> = {}): DiagramLink => ({ from, to, label: 'A label of some length', ...more });
const [ASK, FAR, SELF, ANSWER] = [
  message('first', 'second'),
  message('first', 'third'),
  message('third', 'third'),
  message('second', 'first', { line: 'dashed' }),
];
const DATA: Readonly<Record<string, DiagramData>> = {
  calls: { nodes: nodes('first', 'second', 'third'), links: [ASK, FAR, SELF, ANSWER] },
  turned: { nodes: nodes('start', 'end'), links: [message('start', 'end'), message('start', 'start')] },
  narrow: { nodes: nodes('one', 'two'), links: [message('one', 'two')] },
};
/** Each message by its place in its diagram. */
const linkIn = (diagram: string, index: number): string => `#${diagram} [part="connector"]:nth-child(${index + 1} of [part="connector"])`;

/** How exact the edges of a line are, in px: an engine counts a part of the width of the line in. */
const NEAR = 5;
const stopOf = (page: Page, id: string): Promise<string | null> => page.locator(`#${id} [part="base"]`).first().getAttribute('tabindex');

const setData = (page: Page, data: Readonly<Record<string, DiagramData>>): Promise<void> =>
  page.evaluate((all) => Object.entries(all).forEach(([id, one]) => Object.assign(document.getElementById(id) ?? {}, { data: one })), data);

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
    await registerLibrary(page, [`${PREFIX}-sequence-diagram`]);
    await setData(page, DATA);
    await page.locator('#narrow [part="line"]').waitFor({ state: 'attached' });
  });
  afterAll(() => browser.close());

  const boxOf = (selector: string): Promise<Box> =>
    page.locator(selector).evaluate((one) => {
      const { left, right, top, bottom } = one.getBoundingClientRect();
      return { left, right, top, bottom, middle: (left + right) / 2 };
    });
  const lineOf = (diagram: string, index: number): Promise<Box> => boxOf(`${linkIn(diagram, index)} [part="line"]`);

  it('draws each message between the lines of its two ends, one below the other', async () => {
    const [first, second, third, ask, far] = await Promise.all([
      boxOf('#first'),
      boxOf('#second'),
      boxOf('#third'),
      lineOf('calls', 0),
      lineOf('calls', 1),
    ]);
    // The line of a busy participant is a bar, and a message stops at its edge.
    expect(Math.abs(ask.left - first.middle)).toBeLessThan(NEAR);
    expect(Math.abs(ask.right - second.middle)).toBeLessThan(5 + NEAR);
    expect(Math.abs(far.right - third.middle)).toBeLessThan(NEAR);
    expect(ask.top).toBeGreaterThan(first.bottom);
    expect(far.top).toBeGreaterThan(ask.bottom);
  });

  it('keeps a label clear of the lines of the participants', async () => {
    const [first, second, third, label] = await Promise.all([
      boxOf('#first'),
      boxOf('#second'),
      boxOf('#third'),
      boxOf(`${linkIn('calls', 1)} [part="label"]`),
    ]);
    for (const { middle } of [first, second, third]) {
      expect(label.right < middle || label.left > middle).toBe(true);
    }
  });

  it('draws a message to the sender beside its line, inside the diagram', async () => {
    const [third, self, label, drawing] = await Promise.all([
      boxOf('#third'),
      lineOf('calls', 2),
      boxOf(`${linkIn('calls', 2)} [part="label"]`),
      boxOf('#calls [part="drawing"]'),
    ]);
    expect(self.left).toBeGreaterThanOrEqual(third.middle - NEAR);
    expect(label.left).toBeGreaterThan(self.right);
    expect(label.right).toBeLessThanOrEqual(drawing.right + 16);
  });

  it('runs from right to left in a page that is written so', async () => {
    const [start, end, turn, again] = await Promise.all([boxOf('#start'), boxOf('#end'), lineOf('turned', 0), lineOf('turned', 1)]);
    expect(turn.right).toBeLessThanOrEqual(start.middle + NEAR);
    expect(turn.left).toBeGreaterThanOrEqual(end.middle - NEAR);
    expect(again.right).toBeLessThanOrEqual(start.middle + NEAR);
  });

  it('scrolls where it is wider than the page, and only then is a stop of the Tab key', async () => {
    await expect.poll(() => stopOf(page, 'narrow')).toBe('0');
    expect(await stopOf(page, 'calls')).toBeNull();
  });

  it('draws a message again when its place in time changes', async () => {
    const before = await lineOf('calls', 0);
    await setData(page, { calls: { nodes: nodes('first', 'second', 'third'), links: [FAR, SELF, ANSWER, ASK] } });
    await expect.poll(async () => (await lineOf('calls', 3)).top).toBeGreaterThan(before.top);
  });
});
