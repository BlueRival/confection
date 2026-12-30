// The examples of slides in each engine: the frame of a slide with the parts of the library in it, at the size of a slide.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Example } from '../spec-support/sample.ts';
import { example as agenda } from '../src/examples/agenda-slide.example.ts';
import { example as appendix } from '../src/examples/appendix-slide.example.ts';
import { example as architecture } from '../src/examples/architecture-slide.example.ts';
import { example as chart } from '../src/examples/chart-slide.example.ts';
import { example as content } from '../src/examples/content-slide.example.ts';
import { example as metrics } from '../src/examples/metrics-slide.example.ts';
import { example as quote } from '../src/examples/quote-slide.example.ts';
import { example as table } from '../src/examples/table-slide.example.ts';
import { ENGINE_NAMES, launch } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const EXAMPLES: readonly Example[] = [agenda, content, metrics, quote, chart, table, appendix, architecture];
const SAMPLES = EXAMPLES.flatMap(({ samples }) => samples);
const HTML = SAMPLES.map(({ html }) => html).join('');
const BODY = HTML.replaceAll(/(<\/?|class="|\s)cf-/g, `$1${prefix}-`);
const TAGS = [...new Set([...HTML.matchAll(/<cf-([a-z-]+)/g)].map(([, name = '']) => `${prefix}-${name}`))];
/** The lists that the samples set on their components, as text, because the page takes no type that holds itself. */
const INNER = JSON.stringify(Object.assign({}, ...SAMPLES.map(({ inner }) => inner ?? {})));

const setInner = (page: Page): Promise<void> =>
  page.evaluate((json: string) => {
    const inner: Record<string, object> = JSON.parse(json);
    for (const element of document.querySelectorAll<HTMLElement>('[data-inner]')) {
      Object.assign(element, inner[element.dataset['inner'] ?? '']);
    }
  }, INNER);

describe.each(ENGINE_NAMES)('slides made of other parts in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, BODY);
    await registerLibrary(page, TAGS);
    await setInner(page);
  });
  afterAll(() => browser.close());
  const slide = (name: string) => page.getByRole('region', { name, exact: true });

  it('marks the current part of an agenda', async () => {
    const current = page.locator('[aria-current="step"]');
    expect(await current.count()).toBe(1);
    expect(await current.innerText()).toContain('The new landing zone');
  });

  it('draws the chart, the drawing and the rows of the tables', async () => {
    const chartSlide = slide('Production workloads grew from 6 to 47 in ten months');
    await expect.poll(() => chartSlide.locator('svg').count()).toBeGreaterThan(0);
    await expect.poll(() => slide('2 of 4 workloads are ready for the cutover').getByRole('row').count()).toBe(5);
    await expect.poll(() => slide('Production workloads by month, June to October').getByRole('row').count()).toBe(6);
    expect(await slide('Staff reach the service through one protected path').getByText('Booking service', { exact: true }).isVisible()).toBe(true);
  });

  it('draws the text of a table at the size of the text of the slide', async () => {
    const cell = slide('2 of 4 workloads are ready for the cutover').getByText('Booking intake', { exact: true });
    const item = page.getByText('Automatic scans run on every project each night.');
    const sizes = await Promise.all([cell, item].map((text) => text.evaluate((element) => getComputedStyle(element).fontSize)));
    expect(sizes[0]).toBe(sizes[1]);
  });

  it('keeps everything inside the slide', async () => {
    const wide = await page.locator('section[style*="aspect-ratio"]').evaluateAll((slides) => slides.map((one) => one.scrollWidth > one.clientWidth));
    expect(wide).toEqual(SAMPLES.map(() => false));
  });
});
