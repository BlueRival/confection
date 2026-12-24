// Implements components/pagination/spec.md, spec version 0.1.0. Renders the css-elements pagination inside its shadow
// root.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { pageEntries, pageSizeList } from './pagination.helpers';
import type { PageEntry } from './pagination.helpers';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

let nextId = 0;

/**
 * Controls that move between pages of a long list. With `href-template` the controls are links. Without it they are
 * buttons, and the component fires `cf-page-change`.
 *
 * @fires cf-page-change - When the user selects a page in button mode. `detail.page` is the new page, starting at 1.
 * @fires cf-page-size-change - When the user picks a page size. `detail.pageSize` is the new size and `detail.page`
 *   is the page that keeps the first visible item in view.
 * @part summary - The "Showing 21 to 40 of 236 results" text.
 * @part page-size - The page size select.
 * @part nav - The navigation landmark.
 * @part previous - The previous page control.
 * @part next - The next page control.
 * @part page - A page number control.
 * @part current - The current page control.
 * @part ellipsis - The "..." where pages are left out.
 * @part status - The "Page 3 of 12" text of the narrow range.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-pagination',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'pagination.css', 'pagination.host.css'],
  shadow: true,
})
export class CfPagination {
  @Element() host!: HTMLElement;

  /** The current page, starting at 1. */
  @Prop({ reflect: true, mutable: true }) page = 1;
  /** The number of pages. Used when the number of items is not set. */
  @Prop() totalPages?: number;
  /** The number of items in the whole list. With a page size it sets the number of pages and the summary text. */
  @Prop() totalItems?: number;
  /** The number of items on a page. */
  @Prop({ mutable: true }) pageSize?: number;
  /** The page sizes offered, as a list or as numbers separated by commas, such as "10, 20, 50". */
  @Prop() pageSizeOptions?: string | number[];
  /** The address of a page, with {page} where the page number goes. With it the controls are links. */
  @Prop() hrefTemplate?: string;
  /** The accessible name of the navigation. Without it, the text `pagination` of the language of the page: "Pagination" in English. */
  @Prop() label?: string;
  /** The word for the items in the summary text, such as results. Without it, the text `results` of the language of the page: "results" in English. */
  @Prop() noun?: string;
  /** The number of pages, kept up to date by the component. */
  @Prop({ mutable: true }) pages = 1;
  /** The current page, kept inside 1 and the number of pages. Kept up to date by the component. */
  @Prop({ mutable: true }) current = 1;
  /** When the user selects a page in button mode. `detail.page` is the new page, starting at 1. */
  @Event({ eventName: 'cf-page-change', bubbles: true, composed: true, cancelable: false }) cfPageChange!: EventEmitter<{ page: number }>;
  /** When the user picks a page size. `detail.pageSize` is the new size and `detail.page` is the page that keeps the first visible item in view. */
  @Event({ eventName: 'cf-page-size-change', bubbles: true, composed: true, cancelable: false }) cfPageSizeChange!: EventEmitter<{
    pageSize: number;
    page: number;
  }>;

  private readonly uid = `cf-pagination-${++nextId}`;
  private restoreKey = '';

  componentWillRender(): void {
    this.pages = this.pageCount();
    this.current = this.currentPage();
  }

  // The keyed list moves page controls when the numbers change, which drops focus. Focus returns to the control the
  // user used.
  componentDidRender(): void {
    if (!this.restoreKey) {
      return;
    }
    const root = this.host.shadowRoot;
    const target = root?.querySelector<HTMLElement>(`[data-key="${this.restoreKey}"]`);
    if (target && root?.activeElement !== target) {
      target.focus();
    }
    this.restoreKey = '';
  }

  private hasTotal(): boolean {
    return (this.totalItems ?? -1) >= 0 && (this.pageSize ?? 0) > 0;
  }

  private pageCount(): number {
    if (this.hasTotal()) {
      return Math.max(1, Math.ceil((this.totalItems ?? 0) / (this.pageSize ?? 1)));
    }
    return Math.max(1, this.totalPages || 1);
  }

  private currentPage(): number {
    return Math.min(Math.max(1, this.page || 1), this.pageCount());
  }

  private href(page: number): string {
    return (this.hrefTemplate ?? '').replace('{page}', String(page));
  }

  private go(page: number, key: string): void {
    if (page < 1 || page > this.pageCount() || page === this.currentPage()) {
      return;
    }
    this.restoreKey = key;
    this.page = page;
    this.cfPageChange.emit({ page });
  }

  private readonly handleSize = (event: Event): void => {
    const size = Number(targetOf(event, HTMLSelectElement).value);
    const first = (this.currentPage() - 1) * (this.pageSize ?? 0) + 1;
    this.pageSize = size;
    this.page = Math.floor((first - 1) / size) + 1;
    this.cfPageSizeChange.emit({ pageSize: size, page: this.page });
  };

  private renderControl(kind: 'previous' | 'next', targetPage: number) {
    const disabled = targetPage < 1 || targetPage > this.pageCount();
    const isPrevious = kind === 'previous';
    const text = textOf(this.host, isPrevious ? 'previous' : 'next');
    const content = [
      isPrevious ? <Icon name="chevron-left" class="cf-pagination__icon" /> : null,
      <span>{text}</span>,
      isPrevious ? null : <Icon name="chevron-right" class="cf-pagination__icon" />,
    ];
    const name = textOf(this.host, isPrevious ? 'previousPage' : 'nextPage');
    if (this.hrefTemplate) {
      return (
        <a
          part={kind}
          class="cf-pagination__control"
          data-key={kind}
          aria-label={name}
          href={disabled ? undefined : this.href(targetPage)}
          role={disabled ? 'link' : undefined}
          aria-disabled={disabled ? 'true' : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <button
        part={kind}
        type="button"
        class="cf-pagination__control"
        data-key={kind}
        aria-label={name}
        aria-disabled={disabled ? 'true' : undefined}
        onClick={() => this.go(targetPage, kind)}
      >
        {content}
      </button>
    );
  }

  private renderPage(n: number) {
    const isCurrent = n === this.currentPage();
    const label = textOf(this.host, isCurrent ? 'currentPage' : 'page', { page: n });
    if (this.hrefTemplate) {
      return (
        <a
          part={isCurrent ? 'page current' : 'page'}
          class="cf-pagination__page"
          data-key={`p${n}`}
          href={this.href(n)}
          aria-label={label}
          aria-current={isCurrent ? 'page' : undefined}
        >
          {n}
        </a>
      );
    }
    return (
      <button
        part={isCurrent ? 'page current' : 'page'}
        type="button"
        class="cf-pagination__page"
        data-key={`p${n}`}
        aria-label={label}
        aria-current={isCurrent ? 'page' : undefined}
        onClick={() => this.go(n, `p${n}`)}
      >
        {n}
      </button>
    );
  }

  private renderEntry(entry: PageEntry) {
    if (entry.type === 'page') {
      return (
        <li key={`p${entry.n}`} class="cf-pagination__item cf-pagination__item--page">
          {this.renderPage(entry.n)}
        </li>
      );
    }
    return (
      <li key={entry.key} class="cf-pagination__item cf-pagination__item--ellipsis" aria-hidden="true">
        <span part="ellipsis" class="cf-pagination__ellipsis">
          ...
        </span>
      </li>
    );
  }

  private renderSummary() {
    if (!this.hasTotal()) {
      return null;
    }
    const total = this.totalItems ?? 0;
    const size = this.pageSize ?? 0;
    const current = this.currentPage();
    const from = total === 0 ? 0 : (current - 1) * size + 1;
    const to = Math.min(current * size, total);
    const text = textOf(this.host, total === 0 ? 'noneOf' : 'showingRange', {
      from,
      to,
      count: total,
      noun: this.noun ?? textOf(this.host, 'results'),
    });
    return (
      <p part="summary" class="cf-pagination__summary" aria-live={this.hrefTemplate ? undefined : 'polite'}>
        {text}
      </p>
    );
  }

  private renderPageSize() {
    const options = pageSizeList(this.pageSizeOptions);
    const size = this.pageSize ?? 0;
    if (!options.length || !(size > 0)) {
      return null;
    }
    const sizes = options.includes(size) ? options : [...options, size].toSorted((a, b) => a - b);
    return (
      <div class="cf-pagination__page-size">
        <label class="cf-pagination__page-size-label" htmlFor={`${this.uid}-size`}>
          {textOf(this.host, 'rowsPerPage')}
        </label>
        <div class="cf-pagination__select-wrapper">
          <select part="page-size" id={`${this.uid}-size`} class="cf-pagination__select" onChange={this.handleSize}>
            {sizes.map((option) => (
              <option value={option} selected={option === size}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  render() {
    const summary = this.renderSummary();
    const pageSize = this.renderPageSize();
    const current = this.currentPage();
    const pages = this.pageCount();
    return (
      <div class="cf-pagination">
        <div class="cf-pagination__bar">
          {summary === null && pageSize === null ? null : (
            <div class="cf-pagination__info">
              {summary}
              {pageSize}
            </div>
          )}
          <nav part="nav" class="cf-pagination__nav" aria-label={this.label ?? textOf(this.host, 'pagination')}>
            <ul class="cf-pagination__list">
              <li class="cf-pagination__item">{this.renderControl('previous', current - 1)}</li>
              {pageEntries(pages, current).map((entry) => this.renderEntry(entry))}
              <li part="status" class="cf-pagination__item cf-pagination__item--status">
                {textOf(this.host, 'pageOfPages', { page: current, pages })}
              </li>
              <li class="cf-pagination__item">{this.renderControl('next', current + 1)}</li>
            </ul>
          </nav>
        </div>
      </div>
    );
  }
}
