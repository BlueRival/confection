// The page of the brand builder for its tests: the page as it is written, without its frames, and a mock of the preview.
import fs from 'node:fs';
import path from 'node:path';
import { vi } from 'vitest';
import { STOCK_FOLDER } from '../../../pipeline/stock-folder.ts';
import { readBrand, textAt, valueAt } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { fontsOf } from '../fonts.ts';
import type { KeyUse } from '../../../lib/engines/derive.ts';
import { yourColors } from '../your-colors.ts';
import type { PreviewResult } from '../preview-of.ts';
import { BrandBuilder } from './builder.ts';
import type { Setup } from './builder.ts';
import { find } from './dom.ts';

export const PAGES = path.resolve(import.meta.dirname, '..', '..', '..', '..', 'site', 'pages');
export const HARBOR = '{"name":"Harbor","color":{"seeds":{"from":"keys","keys":[{"hex":"#0B2545"}]}}}';

const LIGHT = {
  page: '#FFFFFF',
  surface: '#FFFFFF',
  raised: '#FFFFFF',
  quiet: '#F1F3F5',
  brand: '#0B2545',
  text: '#1A1D22',
  mutedText: '#555B66',
  line: '#D5D9E0',
  outline: '#6B7280',
  primary: '#2557D6',
  onPrimary: '#FFFFFF',
  selected: '#E3ECFF',
  accent: '#B45309',
  success: '#157F3B',
  warning: '#A16207',
  error: '#C8102E',
  info: '#1D4ED8',
};
const DARK = {
  ...LIGHT,
  page: '#101216',
  surface: '#181B20',
  raised: '#20242B',
  quiet: '#20242B',
  text: '#F2F4F7',
  mutedText: '#B4BAC4',
  primary: '#8FB0FF',
  onPrimary: '#0B1220',
};

const statedAt = (brand: Brand, mode: string): Readonly<Record<string, string>> => {
  const stated = valueAt(brand, `color.palette.${mode}`);
  return Object.fromEntries(
    Object.entries(typeof stated === 'object' && stated !== null ? stated : {}).map(([name, hex]) => [name, typeof hex === 'string' ? hex : '']),
  );
};

// The use of each color as the mock gives it: the second is the accent, a mid gray has no hue, and the others have no use.
const useAt = (hex: string, index: number): KeyUse => {
  if (index < 2) {
    return index === 0 ? 'primary' : 'accent';
  }
  return hex === '#808080' ? 'no-hue' : 'unused';
};
const usesOf = (brand: Brand): KeyUse[] => {
  const { way, colors } = yourColors(brand);
  return way === 'keys' ? colors.map((hex, index) => useAt(hex, index)) : [];
};

/** The preview of a brand file, as the mock gives it: the colors and fonts that the file states, and fixed ones for the rest. */
export function mockPreview(brand: Brand): PreviewResult {
  return {
    preview: {
      css: `:root{--name:${textAt(brand, 'name')}}`,
      icons: '.icon{}',
      formats: 'us',
      mode: 'light',
      fonts: {
        headings: textAt(brand, 'type.headings.family') || 'Aleo',
        body: textAt(brand, 'type.body.family') || 'Inter',
        plain: textAt(brand, 'type.plain.family') || 'Fira Code',
      },
      palette: { light: { ...LIGHT, ...statedAt(brand, 'light') }, dark: { ...DARK, ...statedAt(brand, 'dark') } },
      keyUses: usesOf(brand),
    },
  };
}

export const previewOf = vi.fn<Setup['previewOf']>();
export const themeFile = vi.fn<Setup['themeFile']>();

export interface Pages {
  readonly samples: Document;
  readonly app: Document;
  readonly leaving: EventTarget;
}

const bodyOf = (file: string, pattern: RegExp): string =>
  fs.readFileSync(path.join(PAGES, 'brand-builder', 'public', file), 'utf8').replace(pattern, '');

/** Writes the page of the builder and the pages of its two frames, and resets the mocks. */
export function setPages(): Pages {
  sessionStorage.clear();
  document.body.innerHTML = bodyOf('builder.html', /^.*<body>|<\/body>.*$|<iframe.*?<\/iframe>/gsu);
  const [samples, app] = [document.implementation.createHTMLDocument(), document.implementation.createHTMLDocument()];
  for (const page of [samples, app]) {
    page.head.innerHTML = '<style id="theme"></style><style id="icons"></style>';
  }
  samples.body.innerHTML = bodyOf('samples.html', /^.*(?=<section class="brand")|(?<=<\/section>).*$/gsu);
  previewOf.mockReset().mockImplementation(mockPreview);
  themeFile.mockReset().mockResolvedValue(HARBOR);
  return { samples, app, leaving: new EventTarget() };
}

/** Opens the builder on the page. */
export async function openBuilder(pages: Pages, theme = ''): Promise<void> {
  const fonts = fontsOf(fs.readFileSync(path.join(STOCK_FOLDER, 'fonts.json'), 'utf8'));
  await new BrandBuilder({ previewOf, themeFile, ...pages, theme, store: sessionStorage, fonts }).open();
}

/** The brand file as the builder holds it: the text of the tab "Brand file". */
export const fileText = (): string => String(Reflect.get(find('cf-textarea'), 'value'));
export function brandNow(): Brand {
  const read = readBrand(fileText());
  return 'brand' in read ? read.brand : {};
}

/** The element of the library with a label, among those of one tag. */
export function labeled(tag: string, label: string, root: ParentNode = document): HTMLElement {
  const element = [...root.querySelectorAll<HTMLElement>(tag)].find((one) => Reflect.get(one, 'label') === label);
  if (element === undefined) {
    throw new Error(`The page has no ${tag} with the label ${label}.`);
  }
  return element;
}

/** The button with a text, among the buttons of the page and those of the library. */
export function button(text: string, root: ParentNode = document): HTMLElement {
  const element = [...root.querySelectorAll<HTMLElement>('button, cf-button')].find(
    (one) => one.textContent.trim() === text || Reflect.get(one, 'label') === text,
  );
  if (element === undefined) {
    throw new Error(`The page has no button ${text}.`);
  }
  return element;
}

/** Gives a field a value as a visitor does, and waits for the preview. */
export async function enter(field: HTMLElement, value: string, event = 'input'): Promise<void> {
  Object.assign(field, { value });
  field.dispatchEvent(new Event(event, { bubbles: true }));
  await vi.runAllTimersAsync();
}

export async function press(element: HTMLElement): Promise<void> {
  element.click();
  await vi.runAllTimersAsync();
}

/** The step that is on show. */
export const stepShown = (): HTMLElement => find('.builder__panel:not([hidden])');

/** Opens a brand file in the builder, as a visitor does with the field of the page. */
export async function openFile(text: string): Promise<void> {
  const field = find('#file');
  Object.defineProperty(field, 'files', { value: [new File([text], 'brand.json')], configurable: true });
  field.dispatchEvent(new Event('change'));
  await vi.runAllTimersAsync();
}
