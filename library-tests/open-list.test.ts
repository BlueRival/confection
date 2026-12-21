// The open list of a select stays at its field while the page scrolls. Only a real browser scrolls a page and draws what is above it.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const select = `${readPrefix()}-select`;

describe.concurrent.each(ENGINE_NAMES)('the open list of a select in %s', (engine) => {
  let browser: Browser;
  let page: Page;
  const warnings: string[] = [];

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, `<div style="height:4000px;padding:900px 40px 0"><${select} label="Team"></${select}></div>`);
    page.on('console', (message) => warnings.push(message.text()));
    await registerLibrary(page, [select]);
    await page.evaluate(() => {
      Object.assign(document.querySelector('.hydrated') ?? {}, {
        options: [
          { value: 'a', label: 'First' },
          { value: 'b', label: 'Second' },
        ],
      });
      scrollTo(0, 600);
    });
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Second' }).waitFor();
  });

  afterAll(() => browser.close());

  // How far the list is from the left edge and the bottom of its field, and how far the page is scrolled.
  const readPlace = (): Promise<{ left: number; below: number; scrolled: number }> =>
    page.evaluate(async () => {
      const frame = (): Promise<number> =>
        new Promise((done) => {
          requestAnimationFrame(done);
        });
      await frame();
      await frame();
      const root = document.querySelector('.hydrated')?.shadowRoot;
      const [field = new DOMRect(), list = new DOMRect()] = ['combobox', 'listbox'].map(
        (role) => root?.querySelector(`[role="${role}"]`)?.getBoundingClientRect() ?? new DOMRect(),
      );
      return { left: Math.round(list.left - field.left), below: Math.round(list.top - field.bottom), scrolled: scrollY };
    });

  it('stays at its field when the page scrolls, and no script moves it', async () => {
    expect(await readPlace()).toEqual({ left: 0, below: 4, scrolled: 600 });
    await page.evaluate(() => {
      scrollTo(0, 750);
    });
    expect(await readPlace()).toEqual({ left: 0, below: 4, scrolled: 750 });
    expect(warnings).toEqual([]);
  });
});

// A list longer than the room for it scrolls inside itself. Its own scroll leaves it where the user put it.
describe.concurrent.each(ENGINE_NAMES)('a long open list of a select in %s', (engine) => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await launch(engine);
    page = await openLibraryPage(browser, `<div style="padding:40px"><${select} label="Team"></${select}></div>`);
    await registerLibrary(page, [select]);
    await page.evaluate(() => {
      const options = Array.from({ length: 60 }, (_, index) => ({ value: `t${index}`, label: `Team ${index}` }));
      Object.assign(document.querySelector('.hydrated') ?? {}, { options });
    });
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Team 0', exact: true }).waitFor();
  });

  afterAll(() => browser.close());

  it('stays where it was scrolled', async () => {
    const scrolled = await page.evaluate(async () => {
      const frame = (): Promise<number> =>
        new Promise((done) => {
          requestAnimationFrame(done);
        });
      const list = document.querySelector('.hydrated')?.shadowRoot?.querySelector<HTMLElement>('[role="listbox"]');
      if (!list) {
        return -1;
      }
      list.scrollTop = 300;
      await frame();
      await frame();
      return list.scrollTop;
    });
    expect(scrolled).toBe(300);
  });

  it('lets an option below its fold be clicked', async () => {
    await page.getByRole('option', { name: 'Team 50', exact: true }).click({ timeout: 5000 });
    expect(await page.evaluate(() => document.querySelector<HTMLElement & { value: string }>('.hydrated')?.value)).toBe('t50');
  });
});
