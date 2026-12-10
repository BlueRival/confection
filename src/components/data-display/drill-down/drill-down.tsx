// Implements components/drill-down/spec.md, spec version 0.2.0. Renders the css-elements drill-down inside its shadow root.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import type { DrillChange, DrillFilter, DrillLevel } from './drill-down.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  filters: [] as DrillFilter[],
  trail: [] as DrillLevel[],
};

/**
 * A drill-down is the frame of a page that a figure opens: the breadcrumb of the levels passed through, the title of the
 * level, the line that states the carried period and filter, and the figures of the level between the tags. A link in the
 * figures whose `href` is an id after `#` opens that level. The drill-down moves to it, keeps the trail, the filter, and the
 * scroll position of every level, moves focus to the new title, and fires `bx-drill-open`. The page then sets the content
 * and the attributes of the new level. The breadcrumb and the browser Back button return to a level and fire
 * `bx-drill-back`.
 *
 * `trail` is the levels above the current one, [{ id, title }]. `filters` is [{ value, label, text }]: the choices of the
 * filter that every level carries. `text` is the words in the context line and defaults to the label.
 *
 * @slot - The figures of the level: stat blocks, a table, or a list.
 * @fires bx-drill-open - A link in the figures opened a level. detail: { level, title, trail, filter }.
 * @fires bx-drill-back - The user returned to a level above. detail: { level, title, trail, filter }.
 * @fires bx-filter-change - The user changed the filter. detail: { filter }. The change applies to this level and below.
 * @part header - The eyebrow and the title.
 * @part breadcrumb - The breadcrumb of the levels. Drawn below the first level.
 * @part eyebrow - The category line above the title.
 * @part title - The title of the level. It takes focus when a level opens.
 * @part context - The line that states the carried period and filter, and holds the filter.
 * @part filter - The filter control.
 * @part figures - The region that holds the figures.
 */
@Component({
  tag: 'bx-drill-down',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'drill-down.css',
    '../../text-styles/page-title/page-title.css', '../../text-styles/eyebrow-label/eyebrow-label.css', 'drill-down.host.css',
  ],
  shadow: true,
})
export class BxDrillDown {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop({ mutable: true }) heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The period, shown at the start of the context line. */
  @Prop() period = '';
  /** The id of the level that is shown. */
  @Prop({ mutable: true, reflect: true }) level = '';
  /** The label of the filter. */
  @Prop() filterLabel = 'Filter';
  /** The value of the chosen filter. */
  @Prop({ mutable: true, reflect: true }) filter = '';
  /** Shows the filter as text only, without the field to change it. */
  @Prop({ reflect: true }) fixedFilter = false;
  /** The choices of the filter, each with a value and a label. */
  @Prop({ mutable: true }) filters: DrillFilter[] = [];
  /** The levels above the one shown, each with an id and a title. */
  @Prop({ mutable: true }) trail: DrillLevel[] = [];

  /** A link in the figures opened a level. detail: { level, title, trail, filter }. */
  @Event({ eventName: 'bx-drill-open', bubbles: true, composed: true, cancelable: false }) bxDrillOpen!: EventEmitter<DrillChange>;
  /** The user returned to a level above. detail: { level, title, trail, filter }. */
  @Event({ eventName: 'bx-drill-back', bubbles: true, composed: true, cancelable: false }) bxDrillBack!: EventEmitter<DrillChange>;
  /** The user changed the filter. detail: { filter }. The change applies to this level and below. */
  @Event({ eventName: 'bx-filter-change', bubbles: true, composed: true, cancelable: false }) bxFilterChange!: EventEmitter<{ filter: string }>;

  private focusTitle = false;
  private scrollTo: number | null = null;

  private readonly handleClick = (event: Event): void => this.figureClick(event);
  private readonly handlePop = (): void => {
    if (this.trail.length) this.back(this.trail.length - 1, false);
  };

  connectedCallback(): void {
    this.host.addEventListener('click', this.handleClick);
    window.addEventListener('popstate', this.handlePop);
  }

  disconnectedCallback(): void {
    this.host.removeEventListener('click', this.handleClick);
    window.removeEventListener('popstate', this.handlePop);
  }

  componentWillRender(): void {
    applyDefaults<BxDrillDown>(this, DEFAULTS);
  }

  componentDidRender(): void {
    if (this.focusTitle) {
      this.focusTitle = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="title"]')?.focus({ preventScroll: true });
      document.title = this.heading;
    }
    if (this.scrollTo !== null) {
      const top = this.scrollTo;
      this.scrollTo = null;
      requestAnimationFrame(() => window.scrollTo(0, top));
    }
  }

  // A link in the figures whose address is an id after # opens that level.
  private figureClick(event: Event): void {
    const path = event.composedPath();
    if (!path.some((node) => node instanceof Node && node.parentNode === this.host)) return;
    const link = path.find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement && (node.getAttribute('href') ?? '').length > 1 && (node.getAttribute('href') ?? '').startsWith('#'));
    if (!link) return;
    event.preventDefault();
    this.open((link.getAttribute('href') ?? '').slice(1), (link.textContent ?? '').trim());
  }

  private get levelDetail(): DrillChange {
    return { level: this.level, title: this.heading, trail: this.trail, filter: this.filter };
  }

  private open(level: string, title: string): void {
    this.trail = [...this.trail, { id: this.level, title: this.heading, filter: this.filter, scroll: window.scrollY }];
    this.level = level;
    this.heading = title;
    this.focusTitle = true;
    this.scrollTo = 0;
    history.pushState({ depth: this.trail.length }, '');
    this.bxDrillOpen.emit(this.levelDetail);
  }

  private back(index: number, push = true): void {
    const target = this.trail[index];
    if (!target) return;
    this.trail = this.trail.slice(0, index);
    this.level = target.id;
    this.heading = target.title;
    this.filter = target.filter ?? '';
    this.focusTitle = true;
    this.scrollTo = target.scroll ?? 0;
    if (push) history.pushState({ depth: this.trail.length }, '');
    this.bxDrillBack.emit(this.levelDetail);
  }

  private readonly handleCrumbClick = (event: Event): void => {
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
    const index = Number(/^#level-(\d+)$/.exec(link?.getAttribute('href') ?? '')?.[1]);
    if (!link || Number.isNaN(index)) return;
    event.preventDefault();
    this.back(index);
  };

  private readonly handleFilterChange = (event: Event): void => {
    this.filter = (event.target as HTMLInputElement).value;
    this.bxFilterChange.emit({ filter: this.filter });
  };

  private renderContext(chosen: DrillFilter | undefined): VNode | null {
    if (!(this.period || chosen)) return null;
    return (
      <div part="context" class="bx-drill-down__context">
        <p class="bx-drill-down__context-text"><strong>{this.period}</strong>{chosen ? `, ${chosen.text ?? chosen.label}` : null}</p>
        {this.filters.length && !this.fixedFilter ? (
          <div part="filter" class="bx-drill-down__filter">
            <bx-select label={this.filterLabel} options={this.filters} value={this.filter} onChange={this.handleFilterChange}></bx-select>
          </div>
        ) : null}
      </div>
    );
  }

  render(): VNode[] {
    const Heading = headingTag(this.headingLevel, 1);
    const chosen = this.filters.find((f) => f.value === this.filter);
    const crumbs = [...this.trail.map((level, index) => ({ text: level.title, href: `#level-${index}` })), { text: this.heading }];
    return [
      this.trail.length ? <bx-breadcrumb part="breadcrumb" trail={crumbs} onClick={this.handleCrumbClick}></bx-breadcrumb> : null,
      <div part="header" class="bx-drill-down__header">
        {this.eyebrow ? <p part="eyebrow" class="bx-eyebrow-label">{this.eyebrow}</p> : null}
        <Heading part="title" class="bx-page-title" tabindex={-1}>{this.heading}</Heading>
      </div>,
      this.renderContext(chosen),
      <div part="figures" class="bx-drill-down__figures"><slot></slot></div>,
    ];
  }
}
