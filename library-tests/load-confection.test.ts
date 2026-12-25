// Registering the library on a page where the application was there first. A page of plain HTML holds its elements before any script has run, and a script
// of the application may set their values before the library registers them. Only a real browser turns an element that is there into a component.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerComponent, registerLibrary } from './open-library.ts';

const shownSchema = z.object({ options: z.array(z.string()), label: z.string(), hidden: z.boolean() });
type Shown = z.infer<typeof shownSchema>;

const select = `${readPrefix()}-select`;

describe.concurrent.each(ENGINE_NAMES)('a page of plain HTML in %s', (engine) => {
  let browser: Browser;
  // What each way of registering shows, in the page itself and in a shadow root that the application made.
  const shown = new Map<string, readonly Shown[]>();

  beforeAll(async () => {
    browser = await launch(engine);
    const ways = { 'all at once': (page: Page) => registerLibrary(page, [select]), 'one by one': (page: Page) => registerComponent(page, select) };
    await Promise.all(
      Object.entries(ways).map(async ([way, register]) => {
        const tag = `<${select} label="From the page"></${select}>`;
        const page = await openLibraryPage(browser, `${tag}<div><template shadowrootmode="open">${tag}</template></div>`);
        await page.evaluate((name) => {
          for (const root of [document, document.querySelector('div')?.shadowRoot]) {
            Object.assign(root?.querySelector(name) ?? {}, {
              options: [
                { value: 'a', label: 'First' },
                { value: 'b', label: 'Second' },
              ],
            });
          }
        }, select);
        await register(page);
        shown.set(
          way,
          z.array(shownSchema).parse(
            await page.evaluate(
              (name) =>
                [document, document.querySelector('div')?.shadowRoot].map((root) => {
                  const element = root?.querySelector(name);
                  const options = [...(element?.shadowRoot?.querySelectorAll('[role="option"]') ?? [])];
                  const label = element?.shadowRoot?.querySelector('#label')?.textContent.trim() ?? '';
                  return { options: options.map((option) => option.textContent.trim()), label, hidden: Object.hasOwn(element ?? {}, 'options') };
                }),
              select,
            ),
          ),
        );
      }),
    );
  });

  afterAll(() => browser.close());

  describe.each(['all at once', 'one by one'])('with its components registered %s', (way) => {
    it.each([
      ['the page', 0],
      ['a shadow root', 1],
    ])('keeps a value that the application set before that on an element in %s', (_, place) => {
      expect(shown.get(way)?.[place]?.options).toEqual(['First', 'Second']);
    });

    it('keeps what the page itself says, and leaves no value on an element that hides the component behind it', () => {
      expect(shown.get(way)?.map(({ label, hidden }) => [label.includes('From the page'), hidden])).toEqual([
        [true, false],
        [true, false],
      ]);
    });
  });
});
