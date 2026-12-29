// The brand builder: one step at a time on the left, the brand as the library draws it on the right, and the brand file that a visitor opens and downloads.
import type { Problem } from '../../../config/problems.ts';
import { fileNameOf, readBrand, textOf, withValue } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { draftOf, keepDraft } from '../draft.ts';
import { withFont } from '../fonts.ts';
import type { FontChoice } from '../fonts.ts';
import { colorsOfFile } from '../logo-file.ts';
import { madeWith } from '../made-colors.ts';
import type { Mode } from '../made-colors.ts';
import { NEW_BRAND } from '../new-brand.ts';
import type { Preview, previewsWith } from '../preview-of.ts';
import { soundPart } from '../sound-part.ts';
import { withColorAt, withColorMoved, withColors, withNextColor, withoutColor } from '../your-colors.ts';
import { showFonts } from './brand-sheet.ts';
import { makeColorsStep } from './colors-step.ts';
import type { ColorActions } from './colors-step.ts';
import { find, heldBy, make, setAll } from './dom.ts';
import { makeFileView } from './file-view.ts';
import type { FileView } from './file-view.ts';
import { makeDownloadStep, makeFontsStep, makeShapeStep } from './other-steps.ts';
import { makeSteps } from './steps.ts';
import type { Part } from './view.ts';

/** The preview waits this long, in milliseconds, for the next change. */
const PAUSE = 100;
const NEW = 'new';

/** What a visitor can start from: a new brand, and the themes of the website by the names of their brand files. */
/** The elements of the form that open a list over the page. The colors open in the page, and have nothing to close. */
const POPUPS = 'cf-select';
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

function save(brand: Brand): void {
  const address = URL.createObjectURL(new Blob([textOf(brand)], { type: 'application/json' }));
  const link = make('a', { href: address, download: fileNameOf(brand) });
  link.click();
  URL.revokeObjectURL(address);
}

/** The room above a heading that the samples scroll to, in pixels. */
const ROOM_ABOVE = 24;
const WRONG = 'Preview skipped invalid settings';

export class BrandBuilder {
  private brand: Brand = NEW_BRAND;
  /** The brand file that the visitor started with. A color that it states is not one that the visitor set. */
  private began: Brand = NEW_BRAND;
  private start = NEW;
  private edited = false;
  private preview?: Preview;
  private mode?: string;
  private timer?: ReturnType<typeof setTimeout>;
  private replace: () => void = () => undefined;
  private readonly setup: Setup;
  private readonly parts: readonly Part[];
  private readonly file: FileView;

  constructor(setup: Setup) {
    this.setup = setup;
    const colors = makeColorsStep(this.colorActions());
    const fonts = makeFontsStep((use, family) =>
      this.edit(withFont(this.brand, [use, family], this.preview?.fonts ?? { headings: '', body: '', plain: '' })),
    );
    const shape = makeShapeStep(({ path, number }, value) => this.edit(withValue(this.brand, path, number ? Number(value) : value)));
    const download = makeDownloadStep({
      name: (name) => this.edit(withValue(this.brand, 'name', name === '' ? undefined : name)),
      download: () => this.download(),
    });
    this.parts = [colors, fonts, shape, download];
    this.file = makeFileView((brand) => this.edit(brand));
    find('#file-view').append(this.file.element);
    makeSteps(
      [
        { id: 'colors', label: 'Colors', title: 'Add your brand colors', body: colors.element },
        { id: 'fonts', label: 'Fonts', title: 'Choose your fonts', body: fonts.element },
        { id: 'shapes', label: 'Shape', title: 'Corners, lines and shadows', body: shape.element },
        { id: 'download', label: 'Download', title: 'Name your brand and download it', body: download.element },
      ],
      { row: find('#steps'), form: find('#form') },
      (id) => this.showSamplesOf(id),
    );
    this.listen();
  }

  /** Opens what the visitor left in this tab, or else the theme of the address, or else a new brand. */
  async open(): Promise<void> {
    const start = this.setup.theme || NEW;
    const draft = draftOf(this.setup.store, start);
    if (draft === undefined) {
      await this.startFrom(start);
    } else {
      this.begin(draft.brand, start, draft.began);
      this.edited = true;
    }
  }

  private colorActions(): ColorActions {
    return {
      add: () => this.edit(withNextColor(this.brand)),
      change: (index, hex) => this.edit(withColorAt(this.brand, index, hex)),
      remove: (index) => this.edit(withoutColor(this.brand, index)),
      move: (from, to) => this.edit(withColorMoved(this.brand, from, to)),
      logo: (file) => void this.readLogo(file),
      made: (place, hex) => this.edit(madeWith((brand, mode) => this.madeFor(brand, mode), this.began)(this.brand, place, hex)),
    };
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
    find('#download').addEventListener('click', () => this.download());
    // The browser asks before the page is left, in its own words, while there are changes that are not in a file.
    this.setup.leaving.addEventListener('beforeunload', (event) => {
      if (this.edited) {
        event.preventDefault();
      }
    });
    // The builder is shown in a frame of a page. A press on that page is no press here: this frame only loses the focus, so its lists close
    // then, as they do for a press beside them.
    this.setup.leaving.addEventListener('blur', () => {
      for (const popup of document.querySelectorAll<HTMLElement>(POPUPS)) {
        setAll(popup, { open: false });
      }
    });
    const mode = find('#mode');
    mode.addEventListener('change', () => this.showMode(heldBy(mode).value));
    find('#replace').addEventListener('cf-confirm', () => this.replace());
    find('#replace').addEventListener('cf-cancel', () => setAll(start, { value: this.start }));
  }

  private download(): void {
    save(this.brand);
    this.edited = false;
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

  private begin(brand: Brand, start: string, began: Brand = brand): void {
    this.start = start;
    this.edited = false;
    delete this.mode;
    this.brand = brand;
    this.began = began;
    setAll(find('#start'), { value: start });
    this.draw();
  }

  private edit(brand: Brand): void {
    this.edited = true;
    this.brand = brand;
    keepDraft(this.setup.store, this.start || NEW, { brand, began: this.began });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.draw(), PAUSE);
  }

  /** The colors of a logo become the colors of the visitor. The picture stays in the browser. */
  private async readLogo(file: File): Promise<void> {
    try {
      const colors = await colorsOfFile(file);
      this.edit(
        withColors(
          this.brand,
          colors.map(({ hex }) => hex),
        ),
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The picture could not be read.';
      this.showProblems([{ path: '', message }], 'Cannot read logo colors');
    }
  }

  /** The colors that confection makes for a brand file: those on show for the brand as it is, and those of a new preview for another. */
  private madeFor(brand: Brand, mode: Mode): Readonly<Record<string, string>> {
    const preview = brand === this.brand ? this.preview : soundPart(brand, (one) => this.setup.previewOf(one)).preview;
    return preview?.palette[mode] ?? {};
  }

  /** Makes the theme and shows it. A setting that is wrong is left out and named, and the rest is shown. */
  private draw(): void {
    const { preview, problems } = soundPart(this.brand, (brand) => this.setup.previewOf(brand));
    if (preview !== undefined) {
      this.showPreview(preview);
    }
    this.showProblems(problems);
    const view = { brand: this.brand, began: this.began, fonts: this.setup.fonts, ...(this.preview === undefined ? {} : { preview: this.preview }) };
    for (const part of this.parts) {
      part.show(view);
    }
    this.file.show(this.brand);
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
    showFonts(this.setup.samples, preview);
    this.showMode(mode);
  }

  /** Scrolls the samples to those of the step that the visitor works on. The page around them stays where it is. */
  private showSamplesOf(step: string): void {
    const { samples } = this.setup;
    const heading = samples.querySelector(`#samples-${step}`);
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
  }

  private showProblems(problems: readonly Problem[], heading = WRONG): void {
    const texts = [...new Set(problems.map(({ path, message }) => (path === '' ? message : `${path}: ${message}`)))];
    find('#problem-list').replaceChildren(...texts.map((text) => make('li', {}, text)));
    setAll(find('#problems'), { hidden: texts.length === 0, heading });
  }
}
