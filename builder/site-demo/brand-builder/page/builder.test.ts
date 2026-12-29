// @vitest-environment happy-dom
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STOCK_FOLDER } from '../../../pipeline/stock-folder.ts';
import { NEW_BRAND } from '../color-source.ts';
import { textOf } from '../brand-file.ts';
import { fontsOf } from '../options.ts';
import type { Preview, PreviewResult } from '../preview-of.ts';
import { BrandBuilder, STARTS } from './builder.ts';
import type { Setup } from './builder.ts';
import { find } from './dom.ts';

const PAGES = path.resolve(import.meta.dirname, '..', '..', '..', '..', 'site', 'pages');
const HARBOR = '{"name":"Harbor","color":{"seeds":{"from":"keys","keys":[{"hex":"#0B2545"}]}}}';
const PREVIEW: Preview = {
  css: ':root{}',
  icons: '.icon{}',
  formats: 'us',
  mode: 'light',
  families: [{ name: 'blue', hex: '#2557D6' }],
  colors: {
    light: {
      main: [{ name: 'Blue', hex: '#2557D6', uses: ['Main brand color', 'Main buttons'] }],
      used: [{ name: 'Blue 30', hex: '#7DA6FF', uses: ['Links'] }],
      others: [{ name: 'Blue 20', hex: '#A9C6FF', uses: [] }],
    },
    dark: { main: [{ name: 'Blue 20', hex: '#A9C6FF', uses: ['Main buttons'] }], used: [], others: [] },
  },
  fonts: { headings: 'Aleo', body: 'Inter', plain: 'Fira Code' },
  strips: { second: [], main: ['#E8EEFF', '#2557D6'], grays: ['#F2F2F4', '#5A5E63'] },
  ways: {},
  palette: { light: { primary: '#2557D6' }, dark: { primary: '#8FB0FF', accent: '' } },
};

const previewOf = vi.fn<Setup['previewOf']>();
const themeFile = vi.fn<Setup['themeFile']>();
let samples: Document;
let app: Document;
let leaving: EventTarget;
const open = async (theme = ''): Promise<void> => {
  await new BrandBuilder({
    previewOf,
    themeFile,
    samples,
    app,
    leaving,
    theme,
    store: sessionStorage,
    fonts: fontsOf(fs.readFileSync(path.join(STOCK_FOLDER, 'fonts.json'), 'utf8')),
  }).open();
};
const choose = async (theme: string): Promise<void> => {
  Object.assign(find('cf-select#start'), { value: theme }).dispatchEvent(new Event('change'));
  await vi.runAllTimersAsync();
};
const name = async (text: string): Promise<void> => {
  const field = [...document.querySelectorAll('cf-text-input')].find((one) => Reflect.get(one, 'label') === 'Brand name');
  Object.assign(field ?? {}, { value: text });
  field?.dispatchEvent(new Event('input'));
  await vi.runAllTimersAsync();
};
const openFile = async (text: string): Promise<void> => {
  const field = find('#file');
  Object.defineProperty(field, 'files', { value: [new File([text], 'brand.json')], configurable: true });
  field.dispatchEvent(new Event('change'));
  await vi.runAllTimersAsync();
};
/** Whether the browser asks when the visitor leaves the page. */
const asks = (): boolean => !leaving.dispatchEvent(new Event('beforeunload', { cancelable: true }));
const file = (): string => find('#code').textContent;

beforeEach(async () => {
  vi.useFakeTimers();
  sessionStorage.clear();
  document.body.innerHTML = fs
    .readFileSync(path.join(PAGES, 'brand-builder', 'public', 'builder.html'), 'utf8')
    .replace(/^.*<body>|<\/body>.*$|<iframe.*?<\/iframe>/gsu, '');
  [samples, app] = [document.implementation.createHTMLDocument(), document.implementation.createHTMLDocument()];
  for (const page of [samples, app]) {
    page.head.innerHTML = '<style id="theme"></style><style id="icons"></style>';
  }
  samples.body.innerHTML = fs
    .readFileSync(path.join(PAGES, 'brand-builder', 'public', 'samples.html'), 'utf8')
    .replace(/^.*(?=<section class="brand")|(?<=<\/section>).*$/gsu, '');
  previewOf.mockReset().mockReturnValue({ preview: PREVIEW } satisfies PreviewResult);
  themeFile.mockReset().mockResolvedValue(HARBOR);
  leaving = new EventTarget();
  await open();
});
afterEach(() => vi.useRealTimers());

describe('the brand builder', () => {
  it('starts with a new brand, its preview and its file', () => {
    expect(file()).toBe(textOf(NEW_BRAND));
    for (const page of [samples, app]) {
      expect(find('#theme', page).textContent).toBe(':root{}');
      expect(page.documentElement.dataset).toMatchObject({ formats: 'us', theme: 'light' });
    }
    expect(find('#command').textContent).toBe('npx confection build my-brand.json');
  });

  it('shows the brand in the samples: its colors in the mode on show, and the names of its fonts', () => {
    const colors = (): string => find('#brand-colors', samples).textContent;
    expect(colors()).toBe('Blue#2557D6Main brand color, Main buttons');
    expect(find('#brand-shades', samples).textContent).toBe('Blue 20#A9C6FF');
    expect(find('#brand-more', samples).textContent).toBe('Blue 30#7DA6FFLinks');
    expect(find('#brand-more-count', samples).textContent).toBe('2');
    expect(['headings', 'body', 'plain'].map((use) => find(`#brand-font-${use}`, samples).textContent)).toEqual(['Aleo', 'Inter', 'Fira Code']);
    find('.brand__more', samples).setAttribute('open', '');
    Object.assign(find('#mode'), { value: 'dark' }).dispatchEvent(new Event('change'));
    expect(colors()).toBe('Blue 20#A9C6FFMain buttons');
    expect(find('.brand__more', samples).hasAttribute('open')).toBe(true);
  });

  it('starts with the theme of the address', async () => {
    await open('harbor');
    expect(themeFile).toHaveBeenCalledExactlyOnceWith('harbor');
    expect(file()).toContain('"name": "Harbor"');
  });

  it('offers every theme of the website', () => {
    const files = fs.readdirSync(path.join(PAGES, 'overview', 'public', 'brands')).map((one) => path.basename(one, '.json'));
    const offered = STARTS.flatMap(({ options }) => options ?? []).map(({ value }) => value);
    expect(offered.toSorted()).toEqual(files.toSorted());
  });

  it('follows a change, and keeps it for a reload', async () => {
    await name('Lake');
    expect(file()).toContain('"name": "Lake"');
    await open();
    expect(file()).toContain('"name": "Lake"');
  });

  it('asks before it replaces changes, and not before', async () => {
    await choose('harbor');
    expect(file()).toContain('"name": "Harbor"');
    await name('Lake');
    await choose('new');
    expect(find('#replace')).toMatchObject({ open: true });
    find('#replace').dispatchEvent(new Event('cf-cancel'));
    expect(find('cf-select#start')).toMatchObject({ value: 'harbor' });
    expect(file()).toContain('"name": "Lake"');
    await choose('new');
    find('#replace').dispatchEvent(new Event('cf-confirm'));
    await vi.runAllTimersAsync();
    expect(file()).toBe(textOf(NEW_BRAND));
  });

  it('opens a brand file, and says why one does not open', async () => {
    await openFile('{');
    expect(find('#problems').hidden).toBe(false);
    expect(file()).toBe(textOf(NEW_BRAND));
    await openFile(HARBOR);
    expect(find('#problems').hidden).toBe(true);
    expect(file()).toContain('"name": "Harbor"');
    expect(find('cf-select#start')).toMatchObject({ value: '' });
  });

  it('says when a theme does not load', async () => {
    themeFile.mockRejectedValue(new Error('offline'));
    await choose('orchard');
    expect(find('#problem-list').textContent).toContain('Check your connection');
    expect(find('cf-select#start')).toMatchObject({ value: 'new' });
  });

  it('keeps the last preview while a setting is wrong, and says where', async () => {
    previewOf.mockReturnValue({ problems: [{ path: 'shape.corners', message: 'too round' }] });
    await name('Lake');
    expect(find('#theme', samples).textContent).toBe(':root{}');
    expect(find('#problem-list').textContent).toBe('Shapes, Corner roundness (px): too round');
  });

  it('asks for the logo when the colors come from one, and shows no fault', async () => {
    const calls = previewOf.mock.calls.length;
    await openFile(JSON.stringify({ name: 'Lake', color: { seeds: { from: 'logo', logo: './lake.svg' } } }));
    expect(find('#problems')).toMatchObject({ hidden: false, variant: 'info', heading: 'Choose your logo to see its colors' });
    expect(previewOf.mock.calls.length).toBe(calls);
    await choose('harbor');
    expect(find('#problems').hidden).toBe(true);
  });

  it('scrolls the samples to the subject of the chosen tab', () => {
    const view = samples.documentElement;
    Object.defineProperty(samples, 'scrollingElement', { value: view, configurable: true });
    vi.spyOn(find('#samples-shapes', samples), 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 700, 10, 10));
    const tabs = [...document.querySelectorAll('cf-tabs')].find((one) => Reflect.get(one, 'label') === 'Brand settings');
    Object.assign(tabs ?? {}, { selected: 3 });
    tabs?.dispatchEvent(new Event('cf-tab-change'));
    expect(view.scrollTop).toBe(676);
  });

  it('keeps the mode that the visitor chose until another brand file opens', async () => {
    Object.assign(find('#mode'), { value: 'dark' }).dispatchEvent(new Event('change'));
    await name('Lake');
    expect(app.documentElement.dataset['theme']).toBe('dark');
    await choose('harbor');
    find('#replace').dispatchEvent(new Event('cf-confirm'));
    await vi.runAllTimersAsync();
    expect(app.documentElement.dataset['theme']).toBe('light');
  });

  it('has the browser ask before the page is left with changes that are in no file', async () => {
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    expect(asks()).toBe(false);
    await name('Lake');
    expect(asks()).toBe(true);
    find('#download').click();
    expect(asks()).toBe(false);
  });

  it('downloads the brand file under the name of the brand', () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    find('#download').click();
    expect(click.mock.contexts).toMatchObject([{ download: 'my-brand.json' }]);
  });
});
