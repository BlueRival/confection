// Implements layouts/search-results-page/spec.md, spec version 0.2.0. Renders the css-elements search results page inside its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { splitByQuery, targetValue } from './search-results-page.helpers';
import type { SearchType } from './search-results-page.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  types: [] as SearchType[],
};

/**
 * The search results page shows the content that matches a query as a list of titled links with snippets, and lets the
 * reader narrow the list by type. The eyebrow, the title, the label of the search field, the count line, and the
 * selected type are attributes. The results are `bx-search-result` tags between the tags. The page owns the text in the
 * search field and the type filter, and tells the page that holds it what the reader did with events. It marks the
 * words of `query` in each title and snippet. The `types` property lists the filter options: [{ value, label }]. The
 * filter is a select below the wide range and a radio group from it. The count is a polite status region. The title is
 * the `h1` of the page unless `heading-level` says otherwise, and each result title is one level below it.
 *
 * @slot - The results, as `bx-search-result` tags.
 * @slot pagination - The pagination for the results. It is not drawn when the page has no results.
 * @slot empty - The guidance for a search that found nothing. When it has content, the page draws the empty state
 * around it and does not draw the filter, the list, or the pagination.
 * @fires bx-search - The reader submitted the search field, with the button or with Enter. `detail.query` is the text.
 * @fires bx-filter - The reader chose a type. `detail.type` is its value.
 * @part base - The page.
 * @part header - The page header with the eyebrow and the title.
 * @part search - The search form.
 * @part field - The region that holds the search field.
 * @part layout - The grid of the filter and the results.
 * @part filter-select - The region of the type select, drawn below the wide range.
 * @part filters - The region of the type radio group, drawn from the wide range.
 * @part results - The region of the count and the list.
 * @part count - The status line with the number of results.
 * @part list - The ordered list of results.
 * @part result - One result.
 * @part title - The title of a result, a heading that holds the link.
 * @part path - The path of a result.
 * @part snippet - The snippet of a result.
 * @part match - A marked query word.
 * @part pagination - The region of the pagination.
 * @part no-results - The empty state.
 * @part guidance - The region that holds the guidance.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-search-results-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../feedback/empty-state/empty-state.css', 'search-results-page.css', 'search-results-page.host.css'],
  shadow: true,
})
export class BxSearchResultsPage {
  @Element() host!: HTMLElement;

  /** The reader submitted the search field, with the button or with Enter. `detail.query` is the text. */
  @Event({ eventName: 'bx-search', bubbles: true, composed: true, cancelable: false }) bxSearch!: EventEmitter<{ query: string }>;
  /** The reader chose a type. `detail.type` is its value. */
  @Event({ eventName: 'bx-filter', bubbles: true, composed: true, cancelable: false }) bxFilter!: EventEmitter<{ type: string }>;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The search, shown in the field and marked in the results. */
  @Prop() query = '';
  /** The label of the search field. */
  @Prop() searchLabel = 'Search';
  /** The chosen type filter. The default is all. */
  @Prop({ reflect: true, mutable: true }) type = 'all';
  /** The choices of the type filter, each with a value and a label. Include the option for all types. */
  @Prop({ mutable: true }) types: SearchType[] = [];
  /** The label of the type field on a narrow page. */
  @Prop() selectLabel = 'Show';
  /** The label of the filter. */
  @Prop() filterLabel = 'Filter by type';
  /** The text that states how many results there are. */
  @Prop() countText = '';
  /** The number of the first result in the list. */
  @Prop() start = 1;
  /** The heading shown when nothing matches. */
  @Prop() noResultsHeading = '';
  /** The text shown when a search finds nothing. */
  @Prop() noResultsText = '';

  @State() draft = '';

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly items = new ChildItems(() => this.host, 'bx-search-result', 'result');

  connectedCallback(): void {
    this.slots.connect();
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.items.disconnect();
  }

  // The field shows the submitted query again when the page that holds this tag changes it.
  componentWillLoad(): void {
    this.draft = this.query;
  }

  @Watch('query')
  queryChanged(next: string): void {
    this.draft = next;
  }

  componentWillRender(): void {
    applyDefaults<BxSearchResultsPage>(this, DEFAULTS);
  }

  private readonly handleSearch = (event?: Event): void => {
    event?.preventDefault();
    this.bxSearch.emit({ query: this.draft.trim() });
  };

  private readonly handleFilter = (event: Event): void => {
    this.type = targetValue(event);
    this.bxFilter.emit({ type: this.type });
  };

  private readonly handleInput = (event: Event): void => {
    this.draft = targetValue(event);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter') this.handleSearch(event);
  };

  private renderEmpty(level: number): VNode {
    const Title = headingTag(level, 2);
    return (
      <section part="no-results" class="bx-empty-state bx-empty-state--bordered" aria-labelledby="empty-title">
        <span class="bx-empty-state__art" aria-hidden="true"><Icon name="search" class="bx-empty-state__icon" /></span>
        <Title class="bx-empty-state__title" id="empty-title">{this.noResultsHeading}</Title>
        <div part="guidance" class="bx-search-results-page__guidance">
          {this.noResultsText ? <p class="bx-empty-state__text">{this.noResultsText}</p> : null}
          <slot name="empty"></slot>
        </div>
      </section>
    );
  }

  private renderMarked(text: string): (string | VNode)[] {
    return splitByQuery(text, this.query).map((part) => (part.match ? <mark part="match" class="bx-search-results-page__match">{part.text}</mark> : part.text));
  }

  private renderResult(item: Element, Title: ReturnType<typeof headingTag>): VNode {
    return (
      <li part="result" class="bx-search-results-page__result">
        <bx-tag label={itemText(item, 'type')}></bx-tag>
        <Title part="title" class="bx-search-results-page__title"><a href={itemText(item, 'href')}>{this.renderMarked(itemText(item, 'heading'))}</a></Title>
        <p part="path" class="bx-search-results-page__path">{itemText(item, 'path')}</p>
        <p part="snippet" class="bx-search-results-page__snippet">{this.renderMarked(itemText(item, 'snippet'))}</p>
      </li>
    );
  }

  private renderFilters(): VNode[] {
    return [
      <div part="filter-select" class="bx-search-results-page__filter-select">
        <bx-select label={this.selectLabel} options={this.types} value={this.type} onChange={this.handleFilter}></bx-select>
      </div>,
      <div part="filters" class="bx-search-results-page__filters">
        <bx-radio-group label={this.filterLabel} options={this.types} value={this.type} onChange={this.handleFilter}></bx-radio-group>
      </div>,
    ];
  }

  private renderResults(level: number, empty: boolean, filtered: boolean): VNode {
    const Title = headingTag(level, 2);
    const results = empty ? [] : this.items.elements;
    return (
      <div part="results" class={{ 'bx-search-results-page__results': true, 'bx-search-results-page__results--full': !filtered }}>
        <p part="count" class="bx-search-results-page__count" role="status">{this.countText}</p>
        {empty ? this.renderEmpty(level) : null}
        {results.length ? <ol part="list" class="bx-search-results-page__list" start={this.start}>{results.map((item) => this.renderResult(item, Title))}</ol> : null}
        {!empty && this.slots.has('pagination') ? <div part="pagination"><slot name="pagination"></slot></div> : null}
      </div>
    );
  }

  render(): VNode {
    const level = Math.min(6, (Number(this.headingLevel) || 1) + 1);
    const empty = this.slots.has('empty');
    const filtered = !empty && (this.types?.length ?? 0) > 0;
    return (
      <div part="base" class="bx-search-results-page">
        <bx-page-header part="header" eyebrow={this.eyebrow || undefined} heading={this.heading} heading-level={this.headingLevel}></bx-page-header>
        <form part="search" class="bx-search-results-page__search" role="search" aria-label={this.searchLabel} onSubmit={this.handleSearch}>
          <div part="field" class="bx-search-results-page__field">
            <bx-text-input label={this.searchLabel} type="search" value={this.draft} onInput={this.handleInput} onKeyDown={this.handleKeydown}></bx-text-input>
          </div>
          <bx-button iconStart="search" onClick={this.handleSearch}>Search</bx-button>
        </form>
        <div part="layout" class="bx-search-results-page__layout">
          {filtered ? this.renderFilters() : null}
          {this.renderResults(level, empty, filtered)}
        </div>
      </div>
    );
  }
}
