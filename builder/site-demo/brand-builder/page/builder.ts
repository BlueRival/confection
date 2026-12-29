// The brand builder: the form, the preview beside it, and the brand file that a visitor opens and downloads.
import type { LogoColor } from '../../../lib/engines/logo-colors.ts';
import type { Problem } from '../../../config/problems.ts';
import { countAt, fileNameOf, readBrand, textAt, textOf } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { changed, NEW_BRAND, settled, sourceOf, withSource } from '../color-source.ts';
import { draftOf, keepDraft } from '../draft.ts';
import { colorsOfFile, readerOf } from '../logo-file.ts';
import type { FontChoice } from '../options.ts';
import type { TabId } from '../field-types.ts';
import type { Preview, previewsWith } from '../preview-of.ts';
import { placeOf, problemsByPath } from '../problem-text.ts';
import { showBrand } from './brand-sheet.ts';
import type { Control, View } from './control.ts';
import { find, heldBy, make, setAll } from './dom.ts';
import { makeForm } from './form.ts';

/** The preview waits this long, in milliseconds, for the next change. */
const PAUSE = 100;
const NEW = 'new';

/** What a visitor can start from: a new brand, and the themes of the website by the names of their brand files. */
export const STARTS = [
  { value: NEW, label: 'A new brand' },
  {
    group: 'Themes',
    options: [
      { value: 'harbor', label: 'Harbor' },
      { value: 'orchard', label: 'Orchard' },
      { value: 'voltage', label: 'Voltage' },
      { value: 'gazette', label: 'Gazette' },
      { value: 'lagoon', label: 'Lagoon' },
      { value: 'android', label: 'Android' },
      { value: 'ios', label: 'iOS' },
      { value: 'material', label: 'Material' },
      { value: 'nebular', label: 'Nebular' },
    ],
  },
];

export interface Setup {
  readonly previewOf: ReturnType<typeof previewsWith>;
  readonly fonts: readonly FontChoice[];
  /** Gives the text of the brand file of a theme. */
  readonly themeFile: (name: string) => Promise<string>;
  /** The page with the samples of the brand. */
  readonly samples: Document;
  /** The page with the sample application. */
  readonly app: Document;
  readonly store: Storage;
  /** What hears that the visitor is about to leave: the window. */
  readonly leaving: EventTarget;
  /** The theme in the address, or an empty text. */
  readonly theme: string;
}

/** What the form shows of the colors that were made. */
function madeBy(preview: Preview | undefined): Pick<View, 'palette' | 'ways' | 'strips' | 'uses'> {
  if (preview === undefined) {
    return { palette: { light: {}, dark: {} }, ways: {}, strips: { second: [], main: [], grays: [] }, uses: new Map() };
  }
  const { palette, ways, strips, colors } = preview;
  return { palette, ways, strips, uses: new Map([...colors.light.main, ...colors.light.used].map(({ hex, uses }) => [hex, uses])) };
}

function save(brand: Brand): void {
  const address = URL.createObjectURL(new Blob([textOf(brand)], { type: 'application/json' }));
  const link = make('a', { href: address, download: fileNameOf(brand) });
  link.click();
  URL.revokeObjectURL(address);
}

/** The room above a heading that the samples scroll to, in pixels. */
const ROOM_ABOVE = 24;

export class BrandBuilder {
  private brand: Brand = NEW_BRAND;
  private start = NEW;
  private edited = false;
  private logo: readonly LogoColor[] = [];
  private preview?: Preview;
  private mode?: string;
  private timer?: ReturnType<typeof setTimeout>;
  private replace: () => void = () => undefined;
  private readonly setup: Setup;
  private readonly form: Control;

  constructor(setup: Setup) {
    this.setup = setup;
    this.form = makeForm({
      change: (path, value) => this.edit(changed(this.brand, path, value)),
      replace: (brand) => this.edit(brand),
      source: (source) =>
        this.edit(withSource(this.brand, source, { primary: this.preview?.palette.light['primary'] ?? '', families: this.preview?.families ?? [] })),
      logo: (file) => void this.readLogo(file),
      tab: (tab) => this.showSamplesOf(tab),
    });
    find('#form').append(this.form.element);
    this.listen();
  }

  /** Opens what the visitor left in this tab, or else the theme of the address, or else a new brand. */
  async open(): Promise<void> {
    const start = this.setup.theme || NEW;
    const draft = draftOf(this.setup.store, start);
    if (draft === undefined) {
      await this.startFrom(start);
    } else {
      this.begin(draft, start);
      this.edited = true;
    }
  }

  private listen(): void {
    const start = find('#start');
    setAll(start, { options: STARTS });
    start.addEventListener('change', () => {
      // The empty option stands for the file that the visitor opened.
      const value = heldBy(start).value || this.start;
      if (value !== this.start) {
        this.replaceWith(() => void this.startFrom(value));
      }
    });
    const file = find('#file');
    find('#open').addEventListener('click', () => file.click());
    file.addEventListener('change', () => void this.openFile(file));
    find('#download').addEventListener('click', () => {
      save(this.brand);
      this.edited = false;
    });
    // The browser asks before the page is left, in its own words, while there are changes that are not in a file.
    this.setup.leaving.addEventListener('beforeunload', (event) => {
      if (this.edited) {
        event.preventDefault();
      }
    });
    const mode = find('#mode');
    mode.addEventListener('change', () => this.showMode(heldBy(mode).value));
    find('#replace').addEventListener('cf-confirm', () => this.replace());
    find('#replace').addEventListener('cf-cancel', () => setAll(start, { value: this.start }));
  }

  /** Runs an action that replaces the brand file. When the visitor changed the file, it asks first. */
  private replaceWith(action: () => void): void {
    this.replace = action;
    if (this.edited) {
      setAll(find('#replace'), { open: true });
    } else {
      action();
    }
  }

  private async startFrom(start: string): Promise<void> {
    try {
      const read = start === NEW ? { brand: NEW_BRAND } : readBrand(await this.setup.themeFile(start));
      this.take(read, start);
    } catch {
      this.take({ problem: 'The theme could not be loaded. Check your connection and choose it again.' }, start);
    }
  }

  private async openFile(field: HTMLElement): Promise<void> {
    const [file] = field instanceof HTMLInputElement ? (field.files ?? []) : [];
    if (file === undefined || !(field instanceof HTMLInputElement)) {
      return;
    }
    const read = readBrand(await file.text());
    // The same file can be chosen again.
    field.value = '';
    if ('problem' in read) {
      this.take(read, this.start);
    } else {
      this.replaceWith(() => this.take(read, ''));
    }
  }

  private take(read: ReturnType<typeof readBrand>, start: string): void {
    if ('problem' in read) {
      setAll(find('#start'), { value: this.start });
      this.showProblems([{ path: '', message: read.problem }], 'The brand file did not open');
    } else {
      this.begin(read.brand, start);
    }
  }

  private begin(brand: Brand, start: string): void {
    this.start = start;
    this.edited = false;
    this.logo = [];
    delete this.mode;
    this.brand = settled(brand);
    setAll(find('#start'), { value: start });
    this.draw();
  }

  private edit(brand: Brand): void {
    this.edited = true;
    this.brand = brand;
    keepDraft(this.setup.store, this.start || NEW, brand);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.draw(), PAUSE);
  }

  private async readLogo(file: File): Promise<void> {
    try {
      this.logo = await colorsOfFile(file);
      this.edit(changed(this.brand, 'color.seeds.logo', `./${file.name}`));
    } catch (error) {
      this.showProblems([{ path: 'color.seeds.logo', message: error instanceof Error ? error.message : 'The picture could not be read.' }]);
    }
  }

  /** The brand colors in their order: those of the file, or those of the logo. */
  private colors(): readonly string[] {
    const count = countAt(this.brand, 'color.seeds.keys');
    return sourceOf(this.brand) === 'logo'
      ? this.logo.map(({ hex }) => hex)
      : Array.from({ length: count }, (_, index) => textAt(this.brand, `color.seeds.keys.${index}.hex`));
  }

  /** A brand file names its logo and does not hold it, so the visitor has to choose the picture. That is a next step and no fault. */
  private waitsForLogo(): boolean {
    return sourceOf(this.brand) === 'logo' && this.logo.length === 0;
  }

  /** Makes the theme and shows it. While a setting is wrong or the logo is missing, the last preview stays. */
  private draw(): void {
    const waits = this.waitsForLogo();
    const result = waits ? { problems: [] } : this.setup.previewOf(this.brand, readerOf(this.logo));
    const problems = 'problems' in result ? result.problems : [];
    if ('preview' in result) {
      this.showPreview(result.preview);
    }
    this.showProblems(problems);
    if (waits) {
      setAll(find('#problems'), { hidden: false, variant: 'info', heading: 'Choose your logo to see its colors' });
    }
    this.form.show({
      brand: this.brand,
      colors: this.colors(),
      fonts: this.setup.fonts,
      problems: problemsByPath(problems),
      ...madeBy(this.preview),
    });
    setAll(find('#code'), { textContent: textOf(this.brand), fileName: fileNameOf(this.brand) });
    setAll(find('#command'), { textContent: `npx confection build ${fileNameOf(this.brand)}` });
  }

  private showPreview(preview: Preview): void {
    for (const page of [this.setup.samples, this.setup.app]) {
      find('#theme', page).textContent = preview.css;
      find('#icons', page).textContent = preview.icons;
      page.documentElement.dataset['formats'] = preview.formats;
    }
    // The preview follows the mode of the brand file until the visitor chooses one.
    const mode = this.preview?.mode === preview.mode ? (this.mode ?? preview.mode) : preview.mode;
    this.preview = preview;
    this.showMode(mode);
  }

  /** Scrolls the samples to those of the subject that the visitor works on. The page around them stays where it is. */
  private showSamplesOf(tab: TabId): void {
    const { samples } = this.setup;
    const heading = samples.querySelector(`#samples-${tab}`);
    const view = samples.scrollingElement;
    if (heading !== null && view !== null) {
      view.scrollTop += heading.getBoundingClientRect().top - ROOM_ABOVE;
    }
  }

  private showMode(mode: string): void {
    this.mode = mode;
    for (const page of [this.setup.samples, this.setup.app]) {
      page.documentElement.dataset['theme'] = mode;
    }
    setAll(find('#mode'), { value: mode });
    if (this.preview !== undefined) {
      showBrand(this.setup.samples, this.preview, mode);
    }
  }

  private showProblems(problems: readonly Problem[], heading = 'The preview waits for a correction'): void {
    const texts = [...problemsByPath(problems)].map(([path, message]) => (path === '' ? message : `${placeOf(path)}: ${message}`));
    find('#problem-list').replaceChildren(...texts.map((text) => make('li', {}, text)));
    setAll(find('#problems'), { hidden: texts.length === 0, variant: 'error', heading });
  }
}
