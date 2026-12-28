// Implements components/drill-down/spec.md, spec version 0.2.0. Renders the css-elements drill-down inside its shadow root.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import type { DrillChange, DrillFilter, DrillLevel } from './drill-down.types';
import { textOf } from '../../../shared/language/language';
import { fieldText } from '../../../shared/event-target';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  filters: [] as DrillFilter[],
  trail: [] as DrillLevel[],
};

/**
 * A drill-down goes from a figure to the figures behind it, one level at a time. Put each level between the tags as a block
 * with `data-level`, the id of the level, and `data-title`, its title. A link in the figures whose `href` is an id after `#`
 * opens that level: the drill-down shows its block, adds the level left to the breadcrumb, and moves the focus to the new
 * title. The breadcrumb and the browser Back button return to a level, with its filter and its scroll position.
 *
 * A block with `data-filter`, the value of a filter, is shown only while that filter is chosen. A level without a block is
 * one that the page loads later: on `cf-drill-open` the page adds its block, or changes the content that is in no block,
 * which every level shows.
 *
 * `trail` is the levels above the current one, [{ id, title }]. `filters` is [{ value, label, text }]: the choices of the
 * filter that every level carries. `text` is the words in the context line and defaults to the label.
 *
 * @slot - The blocks of the levels, each with `data-level` and `data-title`, or the figures of the level that is shown.
 * @fires cf-drill-open - A link in the figures opened a level. detail: { level, title, trail, filter }.
 * @fires cf-drill-back - The user returned to a level above. detail: { level, title, trail, filter }.
 * @fires cf-filter-change - The user changed the filter. detail: { filter }. The change applies to this level and below.
 * @part header - The eyebrow and the title.
 * @part breadcrumb - The breadcrumb of the levels. Drawn below the first level.
 * @part eyebrow - The category line above the title.
 * @part title - The title of the level. It takes focus when a level opens.
 * @part context - The line that states the carried period and filter, and holds the filter.
 * @part filter - The filter control.
 * @part figures - The region that holds the figures.
 */
@Component({
  tag: 'cf-drill-down',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'drill-down.css',
    '../../text-styles/page-title/page-title.css',
    '../../text-styles/eyebrow-label/eyebrow-label.css',
    'drill-down.host.css',
  ],
  shadow: true,
})
export class CfDrillDown {
  @Element() host!: HTMLElement;

  /** The title of the level that is shown. Without it, the `data-title` of its block. */
  @Prop({ mutable: true }) heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The period, shown at the start of the context line. */
  @Prop() period = '';
  /** The id of the level that is shown. Without it, the level of the first block. */
  @Prop({ mutable: true, reflect: true }) level = '';
  /** The label of the filter. Without it, the text `filter` of the language of the page: "Filter" in English. */
  @Prop() filterLabel?: string;
  /** The value of the chosen filter. */
  @Prop({ mutable: true, reflect: true }) filter = '';
  /** Shows the filter as text only, without the field to change it. */
  @Prop({ reflect: true }) fixedFilter = false;
  /** The choices of the filter, each with a value and a label. */
  @Prop({ mutable: true }) filters: DrillFilter[] = [];
  /** The levels above the one shown, each with an id and a title. */
  @Prop({ mutable: true }) trail: DrillLevel[] = [];

  /** A link in the figures opened a level. detail: { level, title, trail, filter }. */
  @Event({ eventName: 'cf-drill-open', bubbles: true, composed: true, cancelable: false }) cfDrillOpen!: EventEmitter<DrillChange>;
  /** The user returned to a level above. detail: { level, title, trail, filter }. */
  @Event({ eventName: 'cf-drill-back', bubbles: true, composed: true, cancelable: false }) cfDrillBack!: EventEmitter<DrillChange>;
  /** The user changed the filter. detail: { filter }. The change applies to this level and below. */
  @Event({ eventName: 'cf-filter-change', bubbles: true, composed: true, cancelable: false }) cfFilterChange!: EventEmitter<{ filter: string }>;

  private focusTitle = false;
  private scrollTo: number | null = null;

  private readonly handleClick = (event: Event): void => this.figureClick(event);
  private readonly handlePop = (): void => {
    if (this.trail.length) {
      this.back(this.trail.length - 1, false);
    }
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
    applyDefaults<CfDrillDown>(this, DEFAULTS);
    this.level ||= this.blocks()[0]?.getAttribute('data-level') ?? '';
    this.heading ||= this.titleOf(this.level);
  }

  componentDidRender(): void {
    this.showLevel();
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

  private blocks(): HTMLElement[] {
    return Array.from(this.host.querySelectorAll<HTMLElement>('[data-level]')).filter((block) => block.parentElement === this.host);
  }

  private titleOf(level: string): string {
    return (
      this.blocks()
        .find((block) => block.getAttribute('data-level') === level)
        ?.getAttribute('data-title') ?? ''
    );
  }

  // Shows the blocks of the level and the filter, and hides the other blocks.
  private readonly showLevel = (): void => {
    for (const block of this.blocks()) {
      const filter = block.getAttribute('data-filter');
      block.hidden = block.getAttribute('data-level') !== this.level || (filter !== null && filter !== this.filter);
    }
  };

  // A link in the figures whose address is an id after # opens that level.
  private figureClick(event: Event): void {
    const path = event.composedPath();
    if (!path.some((node) => node instanceof Node && node.parentNode === this.host)) {
      return;
    }
    const link = path.find(
      (node): node is HTMLAnchorElement =>
        node instanceof HTMLAnchorElement && (node.getAttribute('href') ?? '').length > 1 && (node.getAttribute('href') ?? '').startsWith('#'),
    );
    if (!link) {
      return;
    }
    event.preventDefault();
    this.open((link.getAttribute('href') ?? '').slice(1), (link.textContent ?? '').trim());
  }

  private get levelDetail(): DrillChange {
    return { level: this.level, title: this.heading, trail: this.trail, filter: this.filter };
  }

  private open(level: string, title: string): void {
    this.trail = [...this.trail, { id: this.level, title: this.heading, filter: this.filter, scroll: window.scrollY }];
    this.level = level;
    this.heading = this.titleOf(level) || title;
    this.focusTitle = true;
    this.scrollTo = 0;
    history.pushState({ depth: this.trail.length }, '');
    this.cfDrillOpen.emit(this.levelDetail);
  }

  private back(index: number, push = true): void {
    const target = this.trail[index];
    if (!target) {
      return;
    }
    this.trail = this.trail.slice(0, index);
    this.level = target.id;
    this.heading = target.title;
    this.filter = target.filter ?? '';
    this.focusTitle = true;
    this.scrollTo = target.scroll ?? 0;
    if (push) {
      history.pushState({ depth: this.trail.length }, '');
    }
    this.cfDrillBack.emit(this.levelDetail);
  }

  private readonly handleCrumbClick = (event: Event): void => {
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
    const index = Number(/^#level-(\d+)$/.exec(link?.getAttribute('href') ?? '')?.[1]);
    if (!link || Number.isNaN(index)) {
      return;
    }
    event.preventDefault();
    this.back(index);
  };

  private readonly handleFilterChange = (event: Event): void => {
    this.filter = fieldText(event);
    this.cfFilterChange.emit({ filter: this.filter });
  };

  private renderContext(chosen: DrillFilter | undefined): VNode | null {
    if (!(this.period || chosen)) {
      return null;
    }
    return (
      <div part="context" class="cf-drill-down__context">
        <p class="cf-drill-down__context-text">
          <strong>{this.period}</strong>
          {chosen ? `, ${chosen.text ?? chosen.label}` : null}
        </p>
        {this.filters.length && !this.fixedFilter ? (
          <div part="filter" class="cf-drill-down__filter">
            <cf-select
              label={this.filterLabel ?? textOf(this.host, 'filter')}
              options={this.filters}
              value={this.filter}
              onChange={this.handleFilterChange}
            ></cf-select>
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
      this.trail.length ? <cf-breadcrumb part="breadcrumb" trail={crumbs} onClick={this.handleCrumbClick}></cf-breadcrumb> : null,
      <div part="header" class="cf-drill-down__header">
        {this.eyebrow ? (
          <p part="eyebrow" class="cf-eyebrow-label">
            {this.eyebrow}
          </p>
        ) : null}
        <Heading part="title" class="cf-page-title" tabindex={-1}>
          {this.heading}
        </Heading>
      </div>,
      this.renderContext(chosen),
      <div part="figures" class="cf-drill-down__figures">
        <slot onSlotchange={this.showLevel}></slot>
      </div>,
    ];
  }
}
