// A table of contents reads the outline of the page (shared/section-outline), so nobody writes or numbers its entries.
import { Component, Element, Prop, State, h } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { textOf } from '../../../shared/language/language';
import { allAround, outlineAround, watchOutline } from '../../../shared/section-outline/section-outline';
import type { OutlineEntry } from '../../../shared/section-outline/section-outline';
import { CfInteractive } from '../../../shared/interactive';

const SHEET = '.cf-document-page';
const DEEPEST_LOOK = 3;

/**
 * A table of contents lists the sections of the page (`cf-section`) with their numbers, in their order, and links to them. It follows when a section is added,
 * moved, renamed or removed. With `pages` it shows the sheet of paper (`document-page`) on which each section starts; the first sheet of the page is 1.
 *
 * @part base - The nav element.
 * @part heading - The heading.
 * @part list - The list of entries.
 * @part entry - One entry.
 * @part link - The link of an entry.
 * @part page - The number of the sheet.
 */
@Component({
  tag: 'cf-table-of-contents',
  styleUrls: ['../../../shared/shadow-base.css', 'table-of-contents.css', 'table-of-contents.host.css'],
  shadow: true,
})
export class CfTableOfContents extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The text of the heading. Without it, the text `contents` of the language of the page: "Contents" in English. */
  @Prop() heading?: string;
  /** The level of the heading, from 1 to 6. */
  @Prop() headingLevel = 2;
  /** How many levels of sections it lists. */
  @Prop() depth = 2;
  /** The id of the element whose sections it lists. Without it, it lists all sections of the page. */
  @Prop() for?: string;
  /** Shows the number of the sheet of paper on which each section starts. */
  @Prop() pages = false;

  @State() private outline: readonly OutlineEntry[] = [];
  private unwatch?: () => void;

  connectedCallback(): void {
    this.unwatch = watchOutline(this.read);
    this.read();
  }

  disconnectedCallback(): void {
    this.unwatch?.();
  }

  private readonly read = (): void => {
    this.outline = [...outlineAround(this.host).values()];
  };

  private listed(): readonly OutlineEntry[] {
    const region = allAround(this.host, '[id]').find((element) => element.id === this.for);
    const within = (section: Element): boolean => this.for === undefined || region?.contains(section) === true;
    return this.outline.filter((entry) => entry.depth <= this.depth && within(entry.section));
  }

  private renderPage(section: Element) {
    const sheet = section.closest(SHEET);
    const page = sheet === null ? '' : allAround(this.host, SHEET).indexOf(sheet) + 1;
    return [
      <span class="cf-table-of-contents__leader" aria-hidden="true"></span>,
      <span part="page" class="cf-table-of-contents__page">
        {page}
      </span>,
    ];
  }

  private renderEntry({ section, label, heading, depth }: OutlineEntry) {
    return (
      <li part="entry" class={`cf-table-of-contents__entry cf-table-of-contents__entry--level-${Math.min(depth, DEEPEST_LOOK)}`}>
        <a part="link" class="cf-table-of-contents__link" href={`#${section.id}`}>
          <span class="cf-table-of-contents__title">{[label, heading].filter(Boolean).join(' ')}</span>
          {this.pages ? this.renderPage(section) : null}
        </a>
      </li>
    );
  }

  render() {
    const Heading = headingTag(this.headingLevel);
    return (
      <nav part="base" class="cf-table-of-contents" aria-labelledby="heading">
        <Heading part="heading" class="cf-table-of-contents__heading" id="heading">
          {this.heading ?? textOf(this.host, 'contents')}
        </Heading>
        <ol part="list" class="cf-table-of-contents__list" role="list">
          {this.listed().map((entry) => this.renderEntry(entry))}
        </ol>
      </nav>
    );
  }
}
