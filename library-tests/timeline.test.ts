// The four forms of a timeline in a browser. Wide: the time of each event is on the other side of the line from its text. Narrow: every form is the
// plain vertical one. No form is wider than its place.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const TAG = `${readPrefix()}-timeline`;
const FORMS = ['', 'alternate', 'orientation="horizontal"', 'orientation="horizontal" alternate'] as const;
const EVENTS = 10;
const events = Array.from(
  { length: EVENTS },
  (_, index) => `<${TAG}-event heading="Event ${index}" time="Day ${index}">What happened</${TAG}-event>`,
);
// A horizontal line whose events have no time, such as the stages of a request.
const untimed = [0, 1, 2]
  .map((index) => `<${TAG}-event heading="Stage ${index}">A detail that takes more than one line in the column of its event</${TAG}-event>`)
  .join('');
const body = `${FORMS.map((form, index) => `<${TAG} id="form-${index}" ${form}>${events.join('')}</${TAG}>`).join('')}<${TAG} id="untimed" orientation="horizontal">${untimed}</${TAG}>`;

/** On which side of the mark a part of an event is. */
type Side = 'above' | 'below' | 'before' | 'after';
interface Sides {
  readonly time: Side;
  readonly title: Side;
}

// The sides of the time and of the title of each event. A part that shares its height with the mark is before or after it.
const sidesOf = (page: Page, form: number): Promise<readonly Sides[]> =>
  page.locator(`#form-${form} li`).evaluateAll((items) =>
    items.map((item) => {
      const boxOf = (part: string): DOMRect => item.querySelector(`[part="${part}"]`)?.getBoundingClientRect() ?? new DOMRect();
      const mark = boxOf('marker');
      const sideOf = (box: DOMRect): Side => {
        if (box.bottom <= mark.top + 1) {
          return 'above';
        }
        if (box.top >= mark.bottom - 1) {
          return 'below';
        }
        return box.right <= mark.left + 1 ? 'before' : 'after';
      };
      return { time: sideOf(boxOf('time')), title: sideOf(boxOf('title')) };
    }),
  );
const inTurns = (first: Sides, second: Sides): readonly Sides[] => events.map((_, index) => (index % 2 === 0 ? first : second));

describe.each(ENGINE_NAMES)('the timeline in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, body);
    await registerLibrary(page, [TAG]);
  });
  afterAll(() => browser.close());

  const isWider = (): Promise<boolean> => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

  it('has the time on the other side of the line from the text where there is room', async () => {
    await page.setViewportSize({ width: 900, height: 700 });
    const [right, left]: readonly [Sides, Sides] = [
      { time: 'before', title: 'after' },
      { time: 'after', title: 'before' },
    ];
    const [below, above]: readonly [Sides, Sides] = [
      { time: 'above', title: 'below' },
      { time: 'below', title: 'above' },
    ];
    expect(await sidesOf(page, 0)).toEqual(inTurns(right, right));
    expect(await sidesOf(page, 1)).toEqual(inTurns(right, left));
    expect(await sidesOf(page, 2)).toEqual(inTurns(below, below));
    expect(await sidesOf(page, 3)).toEqual(inTurns(below, above));
    expect(await isWider()).toBe(false);
  });

  it('puts the text of a horizontal line under the marks when the events have no time', async () => {
    await page.setViewportSize({ width: 900, height: 700 });
    const under = await page.locator('#untimed li').evaluateAll((items) =>
      items.map((item) => {
        const topOf = (part: string): number => item.querySelector(`[part="${part}"]`)?.getBoundingClientRect().top ?? 0;
        const mark = item.querySelector('[part="marker"]')?.getBoundingClientRect().bottom ?? 0;
        return topOf('title') >= mark - 1 && topOf('detail') >= mark - 1;
      }),
    );
    expect(under).toEqual([true, true, true]);
  });

  it('goes on in a new row when the events of a horizontal line do not fit in one', async () => {
    await page.setViewportSize({ width: 900, height: 700 });
    const marks = await page.locator('#form-3 [part="marker"]').evaluateAll((all) => all.map((mark) => Math.round(mark.getBoundingClientRect().top)));
    expect(new Set(marks).size).toBe(2);
    expect(marks).toEqual(marks.toSorted((one, other) => one - other));
  });

  it('is the plain vertical list in a narrow place', async () => {
    await page.setViewportSize({ width: 400, height: 700 });
    const plain = await sidesOf(page, 0);
    expect(plain).toEqual(inTurns({ time: 'after', title: 'below' }, { time: 'after', title: 'below' }));
    for (const form of [1, 2, 3]) {
      expect(await sidesOf(page, form)).toEqual(plain);
    }
    expect(await isWider()).toBe(false);
  });
});
