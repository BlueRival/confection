// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';

const doNothing = (): void => undefined;

type Library = typeof import('./language.ts') & typeof import('./define-language.ts');

// Another copy of the library on the same page, as a part of an application built apart would load.
const copy = async (): Promise<Library> => {
  vi.resetModules();
  return { ...(await import('./language.ts')), ...(await import('./define-language.ts')) };
};

// Each test starts from a fresh page and a fresh module, so no language one test defines is seen by another.
const fresh = async (): Promise<Library> => {
  Reflect.deleteProperty(globalThis, Symbol.for('confection.languages'));
  return copy();
};

const put = (html: string): HTMLElement => {
  document.body.innerHTML = html;
  const found = document.querySelector<HTMLElement>('[data-it]');
  if (found === null) {
    throw new Error('The markup has no element marked data-it');
  }
  return found;
};

afterEach(() => {
  document.documentElement.removeAttribute('lang');
  document.documentElement.removeAttribute('data-formats');
  document.body.removeAttribute('lang');
  document.body.innerHTML = '';
});

describe('the language of an element', () => {
  it('is the lang of the nearest element that has one, then the page, then English', async () => {
    const { languageOf } = await fresh();
    expect(languageOf(put('<div lang="es"><p><b data-it></b></p></div>'))).toBe('es');
    document.documentElement.lang = 'ar';
    expect(languageOf(put('<b data-it></b>'))).toBe('ar');
    document.documentElement.removeAttribute('lang');
    expect(languageOf(put('<b data-it></b>'))).toBe('en');
  });

  it('crosses the shadow root of a component to the lang outside it', async () => {
    const { languageOf } = await fresh();
    const host = put('<section lang="ja"><div data-it></div></section>');
    const inner = document.createElement('span');
    host.attachShadow({ mode: 'open' }).append(inner);
    expect(languageOf(inner)).toBe('ja');
  });

  it('is written in the standard form, and is English when the lang is empty or not a language', async () => {
    const { languageOf } = await fresh();
    expect(languageOf(put('<b lang="es-mx" data-it></b>'))).toBe('es-MX');
    expect(languageOf(put('<b lang="" data-it></b>'))).toBe('en');
    expect(languageOf(put('<b lang="not a language" data-it></b>'))).toBe('en');
  });
});

// Which digits Arabic is written in depends on the version of the language data of the engine, so the numbers are written by the engine.
const n = (count: number): string => new Intl.NumberFormat('ar').format(count);

describe('a text', () => {
  it('is English when the language has no text for the key', async () => {
    const { textOf } = await fresh();
    expect(textOf('fr', 'cancel')).toBe('Cancel');
  });

  it('comes from the region, then the language, then English', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('es', { close: 'Cerrar', open: 'Abrir' });
    defineLanguage('es-MX', { close: 'Cerrar ya' });
    expect([textOf('es-MX', 'close'), textOf('es-MX', 'open'), textOf('es-MX', 'cancel')]).toEqual(['Cerrar ya', 'Abrir', 'Cancel']);
  });

  it('is changed, or added to, by defining a language again, and English can be changed too', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('es', { close: 'Cerrar', open: 'Abrir' });
    defineLanguage('es', { close: 'Cerrar ventana' });
    defineLanguage('en', { close: 'Dismiss' });
    expect([textOf('es', 'close'), textOf('es', 'open'), textOf('en', 'close')]).toEqual(['Cerrar ventana', 'Abrir', 'Dismiss']);
  });

  it('may have a key of the application, found in its language like any other', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('en', { greeting: 'Hello, {name}' });
    defineLanguage('ja', { greeting: 'こんにちは、{name}さん' });
    expect([textOf('ja', 'greeting', { name: '山田' }), textOf('de', 'greeting', { name: 'Ada' })]).toEqual(['こんにちは、山田さん', 'Hello, Ada']);
  });

  it('is the key itself when no language has it, so a missing text shows and breaks nothing', async () => {
    const { textOf } = await fresh();
    expect(textOf('en', 'nowhere')).toBe('nowhere');
  });

  it('writes a number in its value in the way of the language', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('en', { total: '{count} in all' });
    defineLanguage('de', { total: '{count} insgesamt' });
    expect([textOf('en', 'total', { count: 1234.5 }), textOf('de', 'total', { count: 1234.5 })]).toEqual(['1,234.5 in all', '1.234,5 insgesamt']);
  });

  it('takes the plural form of the language for the count', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('en', { rows: { one: '{count} row', other: '{count} rows' } });
    defineLanguage('ar', { rows: { zero: 'لا صفوف', one: 'صف واحد', two: 'صفان', few: '{count} صفوف', many: '{count} صفًا', other: '{count} صف' } });
    expect([textOf('en', 'rows', { count: 1 }), textOf('en', 'rows', { count: 3 })]).toEqual(['1 row', '3 rows']);
    expect([0, 1, 2, 3, 11, 100].map((count) => textOf('ar', 'rows', { count }))).toEqual([
      'لا صفوف',
      'صف واحد',
      'صفان',
      `${n(3)} صفوف`,
      `${n(11)} صفًا`,
      `${n(100)} صف`,
    ]);
  });

  it('leaves a part with no value as it is written', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('en', { greeting: 'Hello, {name}' });
    expect(textOf('en', 'greeting')).toBe('Hello, {name}');
  });

  it('splits where an element of the page goes, in the order of the language, and is whole when the text has no such place', async () => {
    const { defineLanguage, textAround } = await fresh();
    defineLanguage('ja', { asOf: '{time}時点のデータ' });
    const time = { tag: 'time' };
    const link = { tag: 'a' };
    defineLanguage('en', { asOf: 'Data as of {time}, {count} rows', ask: 'To ask, {link} by {time}.' });
    expect(textAround('en', 'asOf', { time, count: 2 })).toEqual(['Data as of ', time, ', 2 rows']);
    expect(textAround('ja', 'asOf', { time })).toEqual([time, '時点のデータ']);
    expect(textAround('en', 'ask', { link, time })).toEqual(['To ask, ', link, ' by ', time, '.']);
    expect(textAround('en', 'nowhere', { time })).toEqual(['nowhere']);
  });
});

describe('defining a language', () => {
  it('refuses a code that is not a language, and a text that is not a text, and says which', async () => {
    const { defineLanguage } = await fresh();
    expect(() => defineLanguage('not a language', { close: 'x' })).toThrow('"not a language" is not a language code');
    expect(() => defineLanguage('es', { close: 5 } as never)).toThrow('The text "close" of the language es');
    expect(() => defineLanguage('es', { rows: { one: 'x' } } as never)).toThrow('The text "rows" of the language es');
    expect(() => defineLanguage('es', { rows: { other: 'x', several: 'y' } } as never)).toThrow('The text "rows" of the language es');
    expect(() => defineLanguage('es', { rows: ['x'] } as never)).toThrow('The text "rows" of the language es');
    expect(() => defineLanguage('es', { rows: null } as never)).toThrow('The text "rows" of the language es');
  });

  it('draws again every component that shows a text, and does so when a lang changes', async () => {
    // The second drawing comes from an observer of the page, so the test waits for that call itself, not for time to pass.
    let drawnAgain = doNothing;
    const second = new Promise<void>((resolve) => {
      drawnAgain = resolve;
    });
    const draw = vi.fn(() => {
      if (draw.mock.calls.length === 2) {
        drawnAgain();
      }
    });
    vi.doMock('@stencil/core', () => ({ forceUpdate: draw }));
    const { defineLanguage, textOf } = await fresh();
    const shown = put('<b data-it></b>');
    textOf(shown, 'close');
    textOf(shown, 'close');
    defineLanguage('es', { close: 'Cerrar' });
    expect(draw.mock.calls).toEqual([[shown]]);
    document.body.lang = 'es';
    await second;
    expect(draw.mock.calls).toEqual([[shown], [shown]]);
    vi.doUnmock('@stencil/core');
  });

  it('forgets a component that the page has let go, and draws the others', async () => {
    const draw = vi.fn();
    vi.doMock('@stencil/core', () => ({ forceUpdate: draw }));
    vi.stubGlobal(
      'WeakRef',
      class {
        deref(): undefined {
          return undefined;
        }
      },
    );
    try {
      const { defineLanguage, textOf } = await fresh();
      textOf(put('<b data-it></b>'), 'close');
      defineLanguage('es', { close: 'Cerrar' });
      defineLanguage('es', { close: 'Cerrar de nuevo' });
      expect(draw).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
      vi.doUnmock('@stencil/core');
    }
  });

  it('are shared by every copy of the library on the page, and each copy draws its own components again', async () => {
    const draw = vi.fn();
    vi.doMock('@stencil/core', () => ({ forceUpdate: draw }));
    const first = await fresh();
    const second = await copy();
    const shown = put('<b data-it lang="es"></b>');
    expect(second.textOf(shown, 'cancel')).toBe('Cancel');
    first.defineLanguage('es', { close: 'Cerrar' });
    expect(second.textOf(shown, 'close')).toBe('Cerrar');
    expect(draw.mock.calls).toEqual([[shown]]);
    vi.doUnmock('@stencil/core');
  });

  it('are given on a server, which has no observer of the page', async () => {
    vi.stubGlobal('MutationObserver', undefined);
    const { textOf } = await fresh();
    expect(textOf(put('<b data-it lang="en"></b>'), 'cancel')).toBe('Cancel');
    vi.unstubAllGlobals();
  });
});

describe('the formats at an element', () => {
  it('are those of the page, with those of each part inside it over them', async () => {
    const { formatsOf } = await fresh();
    document.documentElement.dataset.formats = 'canada-en';
    const host = put('<section data-formats="time: 24h"><div data-it data-formats="currency: EUR"></div></section>');
    const inner = document.createElement('span');
    host.attachShadow({ mode: 'open' }).append(inner);
    expect(formatsOf(inner)).toMatchObject({ region: 'CA', date: 'YYYY-MM-DD', time: '24h', currency: 'EUR', units: 'metric' });
    expect(formatsOf(document.body).currency).toBe('CAD');
  });

  it('are used for the numbers and the halves of the day in a text', async () => {
    const { defineLanguage, textOf } = await fresh();
    defineLanguage('en', { spent: '{amount} spent' });
    const spot = put('<b data-it data-formats="europe; time: AM/PM"></b>');
    expect([textOf(spot, 'spent', { amount: 1234.5 }), textOf(spot, 'pm')]).toEqual(['1.234,5 spent', 'PM']);
    expect([textOf('en', 'spent', { amount: 1234.5 }), textOf('en', 'pm')]).toEqual(['1,234.5 spent', 'p.m.']);
  });
});
