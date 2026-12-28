// Sections in each engine: the numbers follow a section that moves, links and the table of contents lead to a section, and a long heading wraps beside its number.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const PREFIX = readPrefix();
const [SECTION, LINK, CONTENTS] = ['section', 'link', 'table-of-contents'].map((name) => `${PREFIX}-${name}`);
const BODY = `<div style="width: 320px">
  <${CONTENTS} depth="3"></${CONTENTS}>
  <${LINK} id="cites" href="#costs" section-text="number">section</${LINK}>
  <${SECTION} id="first" heading="Purpose"><p style="height: 1200px">Text</p></${SECTION}>
  <${SECTION} id="rules" heading="Requirements"><${SECTION} id="costs" heading="A heading that is long enough to need more than one line here"><p>Text</p>
    <${SECTION} id="deep" heading="Values"></${SECTION}></${SECTION}></${SECTION}>
</div>`;

describe.each(ENGINE_NAMES)('sections in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
  });
  beforeEach(async () => {
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(
      page,
      [SECTION, LINK, CONTENTS].filter((tag) => tag !== undefined),
    );
  });
  afterAll(() => browser.close());

  const link = () => page.locator('#cites a');
  const entries = () => page.getByRole('navigation', { name: 'Contents' }).getByRole('link').allTextContents();

  it('numbers the sections, the link and the contents, and all three follow a section that moves', async () => {
    await expect.poll(entries).toEqual(['1 Purpose', '2 Requirements', expect.stringMatching(/^2\.1 A heading/), '2.1.1 Values']);
    await expect.poll(() => link().textContent()).toBe(' 2.1');
    await page.evaluate(() => document.getElementById('rules')?.after(document.getElementById('first') ?? ''));
    await expect.poll(() => link().textContent()).toBe(' 1.1');
    await expect.poll(entries).toEqual(['1 Requirements', expect.stringMatching(/^1\.1 A heading/), '1.1.1 Values', '2 Purpose']);
    expect(await page.getByRole('heading', { level: 4, name: '1.1.1 Values' }).count()).toBe(1);
  });

  it('goes to the section', async () => {
    await expect.poll(() => link().textContent()).toBe(' 2.1');
    await link().click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(600);
    expect(page.url()).toMatch(/#costs$/);
  });

  it('wraps a long heading beside its number', async () => {
    const heading = page.getByRole('heading', { name: /A heading that is long/ });
    await expect.poll(() => heading.count()).toBe(1);
    const [number, title] = await heading.evaluate((one) => [...one.children].map((part) => part.getBoundingClientRect().toJSON()));
    expect(title.height).toBeGreaterThan(number.height * 0.9);
    expect(title.left).toBeGreaterThanOrEqual(number.right);
    expect(title.right).toBeLessThanOrEqual(331);
  });
});
