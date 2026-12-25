// The built library in the languages of a page: a table that ships with it (Spanish), a language that an application passes in itself (Japanese, with
// some texts left out so that English stands in for them), and a language written right to left (Arabic). Only a real browser draws the characters,
// mirrors a row, and finds the language of an element through its ancestors.
import type { Browser, Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { launch, ENGINE_NAMES } from './engines.ts';
import { openLibraryPage, readPrefix, registerLibrary } from './open-library.ts';

const prefix = readPrefix();
const pagination = `${prefix}-pagination`;
const dateInput = `${prefix}-date-input`;
const LANGUAGES = ['es', 'ja', 'ar'] as const;
type Language = (typeof LANGUAGES)[number];

// Japanese as an application would pass it in: a few texts only.
const JAPANESE = { previous: '前へ', next: '次へ', pageOfPages: '{page} / {pages} ページ', day: '日', month: '月', year: '年' };

const shownSchema = z.object({
  status: z.string(),
  previous: z.string(),
  navName: z.string(),
  previousWidth: z.number(),
  nextLeftOfPrevious: z.boolean(),
  previousIcon: z.string(),
  overflows: z.boolean(),
  dateFields: z.array(z.string()),
});
type Shown = z.infer<typeof shownSchema>;

// Each language has its own block of the page. Arabic sits in a narrow block, where a row that does not fit would show.
const block = (lang: string): string => {
  const dir = lang === 'ar' ? ' dir="rtl" style="inline-size: 360px"' : '';
  return `<div lang="${lang}"${dir}><${pagination} total-pages="5" page="2"></${pagination}><${dateInput} label="Date"></${dateInput}></div>`;
};

async function read(page: Page): Promise<Record<Language, Shown>> {
  const found = await page.evaluate(
    ({ tags, langs }) =>
      Object.fromEntries(
        langs.map((lang) => {
          const root = document.querySelector(`[lang="${lang}"]`);
          const shadow = root?.querySelector(tags.pagination)?.shadowRoot;
          const box = (selector: string): DOMRect => shadow?.querySelector(selector)?.getBoundingClientRect() ?? new DOMRect();
          const host = root?.querySelector(tags.pagination);
          const status = shadow?.querySelector('[part="status"]');
          const fields = [...(root?.querySelector(tags.dateInput)?.shadowRoot?.querySelectorAll('label') ?? [])];
          return [
            lang,
            {
              status: status?.textContent.trim() ?? '',
              previous: shadow?.querySelector('[part="previous"]')?.textContent.trim() ?? '',
              navName: shadow?.querySelector('nav')?.getAttribute('aria-label') ?? '',
              previousWidth: shadow?.querySelector('[part="previous"] span')?.getBoundingClientRect().width ?? 0,
              nextLeftOfPrevious: box('[part="next"]').left < box('[part="previous"]').left,
              previousIcon: getComputedStyle(shadow?.querySelector('[part="previous"] .cf-pagination__icon') ?? document.body).scale,
              overflows: host ? host.scrollWidth > host.clientWidth : true,
              dateFields: fields.map((label) => label.textContent.trim()),
            },
          ];
        }),
      ),
    { tags: { pagination, dateInput }, langs: [...LANGUAGES] },
  );
  return z.record(z.enum(LANGUAGES), shownSchema).parse(found);
}

describe.concurrent.each(ENGINE_NAMES)('the library in other languages in %s', (engine) => {
  let browser: Browser;
  let shown: Record<Language, Shown>;
  // 2 and 5 as this browser writes them in Arabic. Locale data differs between builds: some write 2, some write the Arabic-Indic digit.
  let arabicNumbers: string[];

  beforeAll(async () => {
    browser = await launch(engine);
    const page = await openLibraryPage(browser, LANGUAGES.map(block).join(''));
    // The languages are defined before the components draw, as an application does when it starts.
    // The script raises a flag when it is done, and the test waits for that flag.
    const define = `defineLanguage('es', spanish); defineLanguage('ar', arabic); defineLanguage('ja', ${JSON.stringify(JAPANESE)}); document.body.dataset.languages = 'defined';`;
    await page.addScriptTag({
      type: 'module',
      content: `import { arabic, defineLanguage, spanish } from '${new URL(page.url()).origin}/html/index.js'; ${define}`,
    });
    await page.locator('body[data-languages="defined"]').waitFor({ state: 'attached' });
    await registerLibrary(page, [pagination, dateInput]);
    shown = await read(page);
    arabicNumbers = z.array(z.string()).parse(await page.evaluate(() => [2, 5].map((n) => new Intl.NumberFormat('ar').format(n))));
  });

  afterAll(() => browser.close());

  it('writes the texts of a table that ships with the library, and puts the day first in a Spanish date', () => {
    expect([shown.es.status, shown.es.previous, shown.es.dateFields]).toEqual(['Página 2 de 5', 'Anterior', ['Día', 'Mes', 'Año']]);
  });

  it('writes the texts of a language that the application passed in, and draws its characters', () => {
    expect([shown.ja.status, shown.ja.previous]).toEqual(['2 / 5 ページ', '前へ']);
    expect(shown.ja.previousWidth).toBeGreaterThan(0);
  });

  it('falls back to English for a text that the language passed in leaves out', () => {
    expect(shown.ja.navName).toBe('Pagination');
  });

  it('writes Arabic, mirrors the row of pages, and turns the arrow of Previous to point at the start of the line', () => {
    expect([shown.ar.status, shown.ar.previous, shown.ar.navName]).toEqual([`الصفحة ${arabicNumbers.join(' من ')}`, 'السابق', 'ترقيم الصفحات']);
    expect([shown.ar.nextLeftOfPrevious, shown.es.nextLeftOfPrevious]).toEqual([true, false]);
    expect(shown.ar.previousIcon).toBe('-1 1');
  });

  it('fits the row of pages in a narrow block written right to left', () => {
    expect(shown.ar.overflows).toBe(false);
  });
});
