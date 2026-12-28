import { Build, Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { resizeObserver } from '../../../shared/observers';
import type { PaperMargins, PaperOrientation, PaperSize } from './document-canvas.types';
import { sheetsOf, type Block } from './split';

const STARTS = new Set(['page', 'always', 'left', 'right', 'recto', 'verso']);

/** A length that an element is drawn with, in pixels of paper. A word such as `auto` is 0. */
const pixels = (
  element: Element,
  name: 'inlineSize' | 'marginBlockEnd' | 'marginBlockStart' | 'minBlockSize' | 'paddingInlineEnd' | 'paddingInlineStart' | 'rowGap',
): number => Number.parseFloat(getComputedStyle(element)[name]) || 0;

/** The rules of a page break that the styles of a block set, and its height on paper. `scale` is the size of the sheet on the screen against paper. */
function blockOf(element: HTMLElement, scale: number): Block {
  const { breakBefore, breakAfter } = getComputedStyle(element);
  return {
    height: element.getBoundingClientRect().height / scale + pixels(element, 'marginBlockStart') + pixels(element, 'marginBlockEnd'),
    startsSheet: STARTS.has(breakBefore),
    endsSheet: STARTS.has(breakAfter),
    keepsNext: breakAfter.startsWith('avoid'),
  };
}

/**
 * A document canvas shows the content between its tags as a document on paper. It splits the content into sheets by itself,
 * repeats the running header and footer on each, and counts the pages. When the content changes, it splits it again. Printed,
 * each sheet is one page.
 *
 * A block, which is one element between the tags, stands whole on one sheet. A heading stays with the block after it. The CSS
 * properties `break-before: page` and `break-after: page` on a block start a sheet, and `page-break-rule` has classes for them.
 *
 * @slot - The blocks of the document, one after another: headings, paragraphs, figures and tables.
 * @fires cf-pages-change - The document has another number of pages. detail: { pages }.
 * @part canvas - The surface behind the sheets.
 * @part sheet - One sheet of paper.
 * @part header - The running header of a sheet.
 * @part body - The part of a sheet between its margins.
 * @part footer - The running footer of a sheet.
 */
@Component({
  tag: 'cf-document-canvas',
  styleUrls: ['../../../shared/shadow-base.css', 'document-canvas.css', 'document-canvas.host.css'],
  shadow: true,
})
export class CfDocumentCanvas {
  @Element() host!: HTMLElement;

  /** The size of the paper: letter, legal, tabloid, a4 or a3. */
  @Prop({ reflect: true }) size: PaperSize = 'letter';
  /** How the paper is turned: portrait or landscape. */
  @Prop({ reflect: true }) orientation: PaperOrientation = 'portrait';
  /** The empty edge of a sheet: normal, 1 inch, or narrow, half an inch. */
  @Prop({ reflect: true }) margins: PaperMargins = 'normal';
  /** The text at the start of every header, such as the title of the document. */
  @Prop() headerStart = '';
  /** The text at the end of every header, such as the name of the section. */
  @Prop() headerEnd = '';
  /** The text at the start of every footer, such as the classification. */
  @Prop() footerStart = '';
  /** Leaves out the page number at the end of every footer. */
  @Prop({ reflect: true }) hidePageNumbers = false;
  /** Leaves out the header and the footer of the first sheet, for a cover. It still counts as page 1. */
  @Prop({ reflect: true }) cover = false;

  /** The number of the sheet of each block, counted from 0. */
  @State() _sheets: readonly number[] = [];
  /** The size of a sheet on the screen against its size on paper: 1, or less where the canvas is narrower than the paper. */
  @State() _scale = 1;

  /** The document has another number of pages. detail: { pages }. */
  @Event({ eventName: 'cf-pages-change', bubbles: true, composed: true, cancelable: false }) cfPagesChange!: EventEmitter<{ pages: number }>;

  private readonly resize = resizeObserver(() => this.split());
  private told = 0;

  connectedCallback(): void {
    if (this.told > 0) {
      this.watch();
    }
  }

  disconnectedCallback(): void {
    this.resize.disconnect();
  }

  // A server has no sizes to measure, so it writes the document as one sheet and the browser splits it.
  componentDidLoad(): void {
    if (Build.isBrowser) {
      this.contentChanged();
    }
  }

  // The sheets are there now, so each block can go to its own.
  componentDidRender(): void {
    this.blocks().forEach((block, index) => {
      const name = `sheet-${this._sheets[index] ?? this.pages - 1}`;
      if (block.slot !== name) {
        block.slot = name;
      }
    });
    if (this.told !== this.pages && this._sheets.length > 0) {
      this.told = this.pages;
      this.cfPagesChange.emit({ pages: this.pages });
    }
  }

  private get pages(): number {
    return (this._sheets.at(-1) ?? 0) + 1;
  }

  private blocks(): HTMLElement[] {
    return Array.from(this.host.querySelectorAll<HTMLElement>('*')).filter((block) => block.parentElement === this.host);
  }

  private part(name: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`[part="${name}"]`) ?? null;
  }

  private watch(): void {
    this.resize.disconnect();
    for (const watched of [this.part('canvas'), ...this.blocks()]) {
      if (watched) {
        this.resize.observe(watched);
      }
    }
  }

  private readonly contentChanged = (): void => {
    this.watch();
    this.split();
  };

  // Measures every block and gives it a sheet. All sheets are equally wide, so a block has its height wherever it stands.
  private split(): void {
    const [canvas, sheet, body] = [this.part('canvas'), this.part('sheet'), this.part('body')];
    if (!canvas || !sheet || !body || pixels(canvas, 'inlineSize') === 0) {
      return;
    }
    const paper = pixels(sheet, 'inlineSize');
    this._scale = Math.min(1, (pixels(canvas, 'inlineSize') - pixels(canvas, 'paddingInlineStart') - pixels(canvas, 'paddingInlineEnd')) / paper);
    const scale = sheet.getBoundingClientRect().width / paper;
    const room = { height: pixels(body, 'minBlockSize'), gap: pixels(body, 'rowGap') };
    const sheets = sheetsOf(
      this.blocks().map((block) => blockOf(block, scale)),
      room,
    );
    if (sheets.join() !== this._sheets.join()) {
      this._sheets = sheets;
    }
  }

  private renderRow(name: 'header' | 'footer', start: string, end: string): VNode | null {
    return start || end ? (
      <div part={name} class={`cf-document-canvas__row cf-document-canvas__${name}`}>
        <p class="cf-document-canvas__text">{start}</p>
        <p class="cf-document-canvas__text">{end}</p>
      </div>
    ) : null;
  }

  private renderSheet(index: number): VNode {
    const label = textOf(this.host, 'pageOfPages', { page: index + 1, pages: this.pages });
    const plain = this.cover && index === 0;
    return (
      <section key={index} part="sheet" class="cf-document-canvas__sheet" aria-label={label}>
        {plain ? null : this.renderRow('header', this.headerStart, this.headerEnd)}
        <div part="body" class="cf-document-canvas__body">
          <slot name={`sheet-${index}`} onSlotchange={this.contentChanged}></slot>
          {index === this.pages - 1 ? <slot onSlotchange={this.contentChanged}></slot> : null}
        </div>
        {plain ? null : this.renderRow('footer', this.footerStart, this.hidePageNumbers ? '' : label)}
      </section>
    );
  }

  render(): VNode {
    return (
      <div part="canvas" class="cf-document-canvas">
        <div class="cf-document-canvas__sheets" style={{ '--_scale': String(this._scale) }}>
          {Array.from({ length: this.pages }, (_, index) => this.renderSheet(index))}
        </div>
      </div>
    );
  }
}
