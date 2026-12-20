// A side region that stays in view while the page scrolls can be longer than the window. Its end is then reached by scrolling the region itself, with the
// page in its middle. A region that fits the window does not scroll.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const LONG = 60;
const SHORT = 3;
const TALL = '<div style="block-size: 4000px">Content</div>';

// What a list that takes its entries as a setting is given.
const entries = (count: number): { id: string; label: string }[] =>
  Array.from({ length: count }, (_, index) => ({ id: `to-${index}`, label: `Link ${index}` }));
const links = (count: number): string => Array.from({ length: count }, (_, index) => `<p><a href="#to-${index}">Link ${index}</a></p>`).join('');
const sections = (element: string, count: number): string =>
  Array.from({ length: count }, (_, index) => `<${prefix}-${element} name="s${index}" heading="Section ${index}">Text</${prefix}-${element}>`).join(
    '',
  );

// Each region: the element that has it, the part that stays in view (`host` is the element itself), and the element with so many entries.
const REGIONS = [
  {
    element: 'app-shell',
    part: 'nav',
    draw: (count: number) => `<${prefix}-app-shell><nav slot="nav">${links(count)}</nav>${TALL}</${prefix}-app-shell>`,
  },
  {
    element: 'form-page',
    part: 'aside',
    draw: (count: number) => `<${prefix}-form-page heading="Form"><div slot="aside">${links(count)}</div>${TALL}</${prefix}-form-page>`,
  },
  {
    element: 'settings-screen',
    part: 'nav',
    draw: (count: number) => `<${prefix}-settings-screen>${sections('settings-section', count)}</${prefix}-settings-screen>`,
  },
  {
    element: 'access-explainer-page',
    part: 'contents',
    draw: (count: number) =>
      `<${prefix}-access-explainer-page heading="Access" show-contents>${sections('access-explainer-section', count)}</${prefix}-access-explainer-page>`,
  },
  {
    element: 'in-page-navigation',
    part: 'host',
    draw: () => `<div style="display: flex"><${prefix}-in-page-navigation sticky></${prefix}-in-page-navigation>${TALL}</div>`,
  },
] as const;

interface Region {
  readonly element: string;
  readonly part: string;
  readonly draw: (count: number) => string;
}

describe.each(ENGINE_NAMES)('a side region that stays in view in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, `<main>${REGIONS.map(({ draw }) => draw(SHORT)).join('')}</main>`);
    await page.setViewportSize({ width: 1280, height: 800 });
    await registerLibrary(
      page,
      REGIONS.map(({ element }) => `${prefix}-${element}`),
    );
  });
  afterAll(() => browser.close());

  async function show({ element, draw }: Region, count: number): Promise<void> {
    await page.evaluate(
      ({ html, list, items }) => {
        const main = document.querySelector('main');
        if (!main) {
          throw new Error('The page has no main region');
        }
        main.innerHTML = html;
        Object.assign(main.querySelector(list) ?? {}, { items });
      },
      { html: draw(count), list: `${prefix}-in-page-navigation`, items: entries(count) },
    );
    await page.locator(`${prefix}-${element}.hydrated`).waitFor();
  }

  // Scrolls the page until the region stays in view, and the region to its end. Gives whether the region scrolled, and whether its end is in the window.
  const readEnd = ({ element, part }: Region): Promise<{ scrolled: boolean; endInView: boolean; focusable: boolean }> =>
    page.evaluate(
      ([tag, name]) => {
        const host = document.querySelector(tag);
        const region = name === 'host' ? host : host?.shadowRoot?.querySelector(`[part="${name}"]`);
        if (!region) {
          throw new Error(`No ${name} in ${tag}`);
        }
        window.scrollTo(0, 1000);
        region.scrollTop = region.scrollHeight;
        return {
          scrolled: region.scrollTop > 0,
          endInView: region.getBoundingClientRect().bottom <= window.innerHeight,
          focusable: region.hasAttribute('tabindex'),
        };
      },
      [`${prefix}-${element}`, part] as const,
    );

  it.each(REGIONS)('scrolls the $part of $element by itself when it is longer than the window, and only then', async (region) => {
    // Help text may hold no link, so the help region itself takes the focus while it scrolls. A menu is reached through its links.
    const focusable = region.element === 'form-page';
    await show(region, LONG);
    // A size is reported to the component after a frame, so the test waits for the result.
    await expect.poll(() => readEnd(region)).toEqual({ scrolled: true, endInView: true, focusable });
    await page.emulateMedia({ media: 'print' });
    expect((await readEnd(region)).scrolled).toBe(false);
    await page.emulateMedia({ media: 'screen' });
    await show(region, SHORT);
    await expect.poll(() => readEnd(region)).toEqual({ scrolled: false, endInView: true, focusable: false });
  });

  it.each(REGIONS.filter(({ element }) => element !== 'app-shell'))(
    'keeps the $part of $element below the header of an application shell',
    async (region) => {
      const shell = `<${prefix}-app-shell><div slot="header" style="block-size: 90px">Header</div>`;
      await show({ ...region, draw: (count) => `${shell}${region.draw(count)}${TALL}</${prefix}-app-shell>` }, LONG);
      const readGap = (): Promise<number> =>
        page.evaluate(
          ([start, tag, name]) => {
            window.scrollTo(0, 1000);
            const host = document.querySelector(tag);
            const box = (name === 'host' ? host : host?.shadowRoot?.querySelector(`[part="${name}"]`))?.getBoundingClientRect();
            const header = document.querySelector(`${start}-app-shell`)?.shadowRoot?.querySelector('[part="header"]')?.getBoundingClientRect();
            return box && header ? box.top - header.bottom : Number.NaN;
          },
          [prefix, `${prefix}-${region.element}`, region.part] as const,
        );
      await expect.poll(readGap).toBeGreaterThan(0);
      expect((await readEnd(region)).endInView).toBe(true);
    },
  );
});
