// Registering the library on a page where the application was there first. A page of plain HTML holds its elements before any script has run, and a script
// of the application may set their values before the library registers them. Only a real browser turns an element that is there into a component.
import { chromium } from 'playwright';
import type { Browser } from 'playwright';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { z } from 'zod';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const shownSchema = z.object({ options: z.array(z.string()), label: z.string(), hidden: z.boolean() });

let browser: Browser;
let shown: z.infer<typeof shownSchema>;

beforeAll(async () => {
  const select = `${readPrefix()}-select`;
  browser = await chromium.launch();
  const page = await openLibraryPage(browser, `<${select} label="From the page"></${select}>`);
  await page.evaluate(() => Object.assign(document.body.firstElementChild ?? {}, { options: [{ value: 'a', label: 'First' }, { value: 'b', label: 'Second' }] }));
  await registerLibrary(page, [select]);
  shown = shownSchema.parse(await page.evaluate(() => {
    const element = document.body.firstElementChild;
    const options = [...(element?.shadowRoot?.querySelectorAll('[role="option"]') ?? [])];
    const label = element?.shadowRoot?.querySelector('#label')?.textContent.trim() ?? '';
    return { options: options.map((option) => option.textContent.trim()), label, hidden: Object.hasOwn(element ?? {}, 'options') };
  }));
});

afterAll(() => browser.close());

it('keeps a value that the application set before the library was registered', () => {
  expect(shown.options).toEqual(['First', 'Second']);
});

it('keeps what the page itself says, and leaves no value on the element that hides the component behind it', () => {
  expect(shown.label).toContain('From the page');
  expect(shown.hidden).toBe(false);
});
