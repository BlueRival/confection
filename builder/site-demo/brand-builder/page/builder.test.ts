// @vitest-environment happy-dom
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { textOf } from '../brand-file.ts';
import { NEW_BRAND } from '../new-brand.ts';
import { STARTS } from './builder.ts';
import { find } from './dom.ts';
import { button, enter, fileText, HARBOR, labeled, openBuilder, PAGES, press, previewOf, setPages, themeFile } from './test-page.ts';
import type { Pages } from './test-page.ts';

let pages: Pages;
const choose = async (theme: string): Promise<void> => enter(find('cf-select#start'), theme, 'change');
const name = async (text: string): Promise<void> => enter(labeled('cf-text-input', 'Brand name'), text);
const openFile = async (text: string): Promise<void> => {
  const field = find('#file');
  Object.defineProperty(field, 'files', { value: [new File([text], 'brand.json')], configurable: true });
  field.dispatchEvent(new Event('change'));
  await vi.runAllTimersAsync();
};
/** Whether the browser asks when the visitor leaves the page. */
const asks = (): boolean => !pages.leaving.dispatchEvent(new Event('beforeunload', { cancelable: true }));
const confirm = async (): Promise<void> => {
  find('#replace').dispatchEvent(new Event('cf-confirm'));
  await vi.runAllTimersAsync();
};

beforeEach(async () => {
  vi.useFakeTimers();
  pages = setPages();
  await openBuilder(pages);
});
afterEach(() => vi.useRealTimers());

describe('the brand builder', () => {
  it('starts with a new brand, its preview and its file', () => {
    expect(fileText()).toBe(textOf(NEW_BRAND));
    for (const page of [pages.samples, pages.app]) {
      expect(find('#theme', page).textContent).toBe(':root{--name:My brand}');
      expect(find('#icons', page).textContent).toBe('.icon{}');
      expect(page.documentElement.dataset).toMatchObject({ formats: 'us', theme: 'light' });
    }
    expect(find('#problems').hidden).toBe(true);
  });

  it('names the fonts of the brand in the samples', () => {
    expect(['headings', 'body', 'plain'].map((use) => find(`#brand-font-${use}`, pages.samples).textContent)).toEqual([
      'Atkinson Hyperlegible Next',
      'Atkinson Hyperlegible Next',
      'Atkinson Hyperlegible Mono',
    ]);
  });

  it('starts with the theme of the address', async () => {
    pages = setPages();
    await openBuilder(pages, 'harbor');
    expect(themeFile).toHaveBeenCalledExactlyOnceWith('harbor');
    expect(fileText()).toContain('"name": "Harbor"');
  });

  it('offers every theme of the website', () => {
    const files = fs.readdirSync(path.join(PAGES, 'overview', 'public', 'brands')).map((one) => path.basename(one, '.json'));
    const offered = STARTS.flatMap(({ options }) => options ?? []).map(({ value }) => value);
    expect(offered.toSorted()).toEqual(files.toSorted());
  });

  it('follows a change after a short wait, and keeps it for a reload', async () => {
    Object.assign(labeled('cf-text-input', 'Brand name'), { value: 'Lake' }).dispatchEvent(new Event('input'));
    expect(fileText()).toContain('"name": "My brand"');
    await vi.runAllTimersAsync();
    expect(fileText()).toContain('"name": "Lake"');
    expect(find('#theme', pages.app).textContent).toBe(':root{--name:Lake}');
    await openBuilder(pages);
    expect(fileText()).toContain('"name": "Lake"');
  });

  it('asks before it replaces changes, and not before', async () => {
    await choose('harbor');
    expect(fileText()).toContain('"name": "Harbor"');
    await name('Lake');
    await choose('new');
    expect(find('#replace')).toMatchObject({ open: true });
    find('#replace').dispatchEvent(new Event('cf-cancel'));
    expect(find('cf-select#start')).toMatchObject({ value: 'harbor' });
    expect(fileText()).toContain('"name": "Lake"');
    await choose('new');
    await confirm();
    expect(fileText()).toBe(textOf(NEW_BRAND));
  });

  it('opens a brand file, and says why one does not open', async () => {
    await openFile('{');
    expect(find('#problems')).toMatchObject({ hidden: false, heading: 'The brand file did not open' });
    expect(fileText()).toBe(textOf(NEW_BRAND));
    await openFile(HARBOR);
    expect(find('#problems').hidden).toBe(true);
    expect(fileText()).toContain('"name": "Harbor"');
    expect(find('cf-select#start')).toMatchObject({ value: '' });
  });

  it('says when a theme does not load', async () => {
    themeFile.mockRejectedValue(new Error('offline'));
    await choose('orchard');
    expect(find('#problem-list').textContent).toContain('Check your connection');
    expect(find('cf-select#start')).toMatchObject({ value: 'new' });
  });

  it('shows the rest of a brand file when one setting is wrong, and names the setting', async () => {
    previewOf.mockImplementation((brand) =>
      'shape' in brand ? { problems: [{ path: 'shape.corners', message: 'must be one of 0, 2, 4' }] } : { preview: { ...PREVIEW_OF_REST } },
    );
    await openFile('{"name":"Lake","shape":{"corners":5}}');
    expect(find('#theme', pages.samples).textContent).toBe('rest');
    expect(find('#problem-list').textContent).toBe('shape.corners: must be one of 0, 2, 4');
    expect(find('#problems')).toMatchObject({ hidden: false, heading: 'Preview skipped invalid settings' });
    expect(fileText()).toContain('"corners": 5');
  });

  it('keeps the last preview when a brand file cannot be shown at all', async () => {
    previewOf.mockReturnValue({ problems: [{ path: '', message: 'the stock is broken' }] });
    await name('Lake');
    expect(find('#theme', pages.samples).textContent).toBe(':root{--name:My brand}');
    expect(find('#problem-list').textContent).toBe('the stock is broken');
  });

  it('keeps the mode that the visitor chose until another brand file opens', async () => {
    Object.assign(find('#mode'), { value: 'dark' }).dispatchEvent(new Event('change'));
    await name('Lake');
    expect(pages.app.documentElement.dataset['theme']).toBe('dark');
    await choose('harbor');
    await confirm();
    expect(pages.app.documentElement.dataset['theme']).toBe('light');
  });

  it('has the browser ask before the page is left with changes that are in no file', async () => {
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    expect(asks()).toBe(false);
    await name('Lake');
    expect(asks()).toBe(true);
    await press(find('#download'));
    expect(asks()).toBe(false);
  });

  it('closes its open lists and color popups when its frame loses the focus, as after a press on the page around it', () => {
    const popups = [find('cf-select#start'), ...document.querySelectorAll<HTMLElement>('cf-color-picker')];
    expect(popups.length).toBeGreaterThan(1);
    for (const popup of popups) {
      Reflect.set(popup, 'open', true);
    }
    Reflect.set(find('#replace'), 'open', true);
    pages.leaving.dispatchEvent(new Event('blur'));
    expect(popups.map((popup) => Reflect.get(popup, 'open'))).toEqual(popups.map(() => false));
    // The question about changes is a dialog, and it stays until the visitor answers it.
    expect(Reflect.get(find('#replace'), 'open')).toBe(true);
  });

  it('downloads the brand file under the name of the brand, from the bar and from the last step', async () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    await press(find('#download'));
    await name('Blue River');
    await press(button('Download brand file', find('#form')));
    expect(click.mock.contexts).toMatchObject([{ download: 'my-brand.json' }, { download: 'blue-river.json' }]);
  });
});

const PREVIEW_OF_REST = {
  css: 'rest',
  icons: '',
  formats: 'us',
  mode: 'light' as const,
  fonts: { headings: 'Aleo', body: 'Inter', plain: 'Fira Code' },
  palette: { light: {}, dark: {} },
  keyUses: [],
};

const type = async (text: string): Promise<void> => enter(find('cf-textarea'), text);

describe('the brand file as text', () => {
  it('replaces the brand when it is a brand file', async () => {
    await type('{"name":"Typed","shape":{"corners":16}}');
    expect(find('#theme', pages.samples).textContent).toBe(':root{--name:Typed}');
    expect(labeled('cf-text-input', 'Brand name')).toMatchObject({ value: 'Typed' });
    expect(find<HTMLInputElement>('input[name="shape.corners"]:checked').value).toBe('16');
  });

  it('stays as the visitor typed it, until they leave the field', async () => {
    await type('{"name":"Typed"}');
    expect(fileText()).toBe('{"name":"Typed"}');
    find('cf-textarea').dispatchEvent(new Event('change'));
    await name('Typed again');
    expect(fileText()).toBe(textOf({ name: 'Typed again' }));
  });

  it('says that a text is no brand file, and keeps the brand', async () => {
    await type('{"name":');
    expect(find('cf-textarea')).toMatchObject({ error: expect.stringContaining('not JSON') });
    expect(find('#theme', pages.samples).textContent).toBe(':root{--name:My brand}');
    await type('{"name":"Typed"}');
    expect(find('cf-textarea')).toMatchObject({ error: '' });
  });
});
