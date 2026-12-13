// Filtering and search narrows a list. It renders the filtering and search bar inside its shadow root.
import { Component, Element, Event, Method, Prop, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { AppliedFilter } from './filtering-and-search.types';

// The typing of a slot element in JSX allows no `class`, so it is given as a spread.
const FILTERS_SLOT = { class: 'bx-filtering-and-search__filters' };

interface PendingFocus {
  index?: number;
  search?: boolean;
}

/**
 * Filtering and search narrows a list. It draws the search field, the Filters button and panel, the applied filter
 * tags, Clear all, and the result count. The page keeps the data: it filters the records, sets `applied` and
 * `count-text`, and puts the results (a table or a list) between the tags.
 *
 * The controls of the filters, usually `bx-select`, go in the `filters` slot. On a narrow container they sit in a
 * panel that the Filters button opens. On a wide container they sit in the bar. A tag with the key `q` stands for the
 * search. The Filters button counts every tag, the search tag too.
 *
 * @slot - The results: a `bx-data-table` or another list.
 * @slot filters - The filter controls, such as `bx-select`. Not drawn when empty.
 * @fires bx-search-change - On each change of the search text. `detail.value` is the text.
 * @fires bx-filter-remove - When the user removes an applied tag. `detail.key` is the key of the tag.
 * @fires bx-clear-all - When the user chooses Clear all.
 * @part base - The block around the bar, the applied tags, the count, and the results.
 * @part search - The row that holds the search field and the Filters button.
 * @part filters-button - The button that opens and closes the panel on a narrow container.
 * @part panel - The region that holds the filters.
 * @part done - The button in the panel that closes it.
 * @part applied - The list of applied filter tags.
 * @part tag - One applied filter tag, a button that removes the filter.
 * @part clear-all - The Clear all button.
 * @part count - The result count.
 * @part results - The region that holds the default slot.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-filtering-and-search',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../actions/button/button.css',
    'filtering-and-search.css', 'filtering-and-search.host.css',
  ],
  shadow: true,
})
export class BxFilteringAndSearch {
  @Element() host!: HTMLElement;

  /** On each change of the search text. `detail.value` is the text. */
  @Event({ eventName: 'bx-search-change', bubbles: true, composed: true, cancelable: false }) bxSearchChange!: EventEmitter<{ value: string }>;
  /** When the user removes an applied tag. `detail.key` is the key of the tag. */
  @Event({ eventName: 'bx-filter-remove', bubbles: true, composed: true, cancelable: false }) bxFilterRemove!: EventEmitter<{ key: string }>;
  /** When the user chooses Clear all. */
  @Event({ eventName: 'bx-clear-all', bubbles: true, composed: true, cancelable: false }) bxClearAll!: EventEmitter<Record<string, never>>;

  /** The search text. */
  @Prop({ mutable: true }) q = '';
  /** The label of the search field. */
  @Prop() searchLabel = 'Search';
  /** Text shown in the empty search field. */
  @Prop() searchPlaceholder = '';
  /** The text that states how many results there are. */
  @Prop() countText = '';
  /** The text of the button that closes the filters on a narrow page. */
  @Prop() doneLabel = 'Close filters';
  /** Whether the filters panel is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The filters in use, each with a key and a label. */
  @Prop() applied: AppliedFilter[] = [];

  private pendingFocus: PendingFocus | null = null;
  private appliedChanged = false;
  private panelFocusWanted = false;
  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  /** Moves focus to the search field. */
  @Method()
  async focusSearch(): Promise<void> {
    this.host.shadowRoot?.querySelector<HTMLElement>('[part="search"] bx-text-input')?.focus();
  }

  private readonly handleSearch = (event: Event): void => {
    this.q = (event.target as HTMLInputElement).value;
    this.bxSearchChange.emit({ value: this.q });
  };

  @Watch('applied')
  onAppliedChange(): void {
    this.appliedChanged = true;
  }

  // Focus moves when the page has replaced `applied`: componentDidRender does it. The event is sent first, so a page that
  // replaces `applied` in its handler has already done it. The request is dropped when the page did not change the tags.
  private fireAndExpect(emit: () => void, target: PendingFocus): void {
    this.appliedChanged = false;
    this.pendingFocus = null;
    emit();
    if (this.appliedChanged) this.pendingFocus = target;
  }

  private removeTag(key: string, index: number): void {
    this.fireAndExpect(() => this.bxFilterRemove.emit({ key }), { index });
  }

  private readonly handleClearAll = (): void => {
    this.fireAndExpect(() => this.bxClearAll.emit({}), { search: true });
  };

  private readonly handleToggle = (): void => {
    this.open = !this.open;
    if (this.open) this.panelFocusWanted = true;
  };

  private closePanel(): void {
    this.open = false;
    this.host.shadowRoot?.querySelector<HTMLElement>('[part="filters-button"]')?.focus();
  }

  private readonly handleDone = (): void => {
    this.closePanel();
  };

  private readonly handlePanelKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.stopPropagation();
      this.closePanel();
    }
  };

  componentDidRender(): void {
    if (this.panelFocusWanted) {
      this.panelFocusWanted = false;
      this.host.querySelector<HTMLElement>(':scope > [slot="filters"]')?.focus();
    }
    if (!this.pendingFocus || !this.appliedChanged) return;
    const { index = 0, search } = this.pendingFocus;
    this.pendingFocus = null;
    const tags = [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[part="tag"]') ?? [])];
    if (search || !tags.length) void this.focusSearch();
    else tags[Math.min(index, tags.length - 1)]?.focus();
  }

  private renderSearch(hasFilters: boolean, filterCount: number): VNode {
    return (
      <div part="search" class="bx-filtering-and-search__search" role="search">
        <bx-text-input class="bx-filtering-and-search__search-field" label={this.searchLabel} type="search"
          placeholder={this.searchPlaceholder || undefined} value={this.q} onInput={this.handleSearch}></bx-text-input>
        {hasFilters ? (
          <button part="filters-button" type="button" class="bx-button bx-button--secondary bx-filtering-and-search__filters-button"
            aria-expanded={this.open ? 'true' : 'false'} aria-controls="filters-panel" onClick={this.handleToggle}>
            <Icon name="filter" class="bx-button__icon" />
            {filterCount ? `Filters (${filterCount})` : 'Filters'}
          </button>
        ) : null}
      </div>
    );
  }

  private renderPanel(): VNode {
    return (
      <div part="panel" class="bx-filtering-and-search__panel" id="filters-panel" onKeyDown={this.handlePanelKeydown}>
        <slot name="filters" {...FILTERS_SLOT}></slot>
        <bx-button part="done" class="bx-filtering-and-search__panel-done" onClick={this.handleDone}>{this.doneLabel}</bx-button>
      </div>
    );
  }

  private renderApplied(applied: AppliedFilter[]): VNode {
    return (
      <ul part="applied" class="bx-filtering-and-search__applied" aria-label="Applied filters">
        {applied.map((tag, index) => (
          <li key={tag.key}>
            <button part="tag" type="button" class="bx-filtering-and-search__tag" aria-label={`Remove filter: ${tag.label}`}
              onClick={() => this.removeTag(tag.key, index)}>
              <span class="bx-filtering-and-search__tag-label">{tag.label}</span>
              <Icon name="close" class="bx-filtering-and-search__tag-icon" />
            </button>
          </li>
        ))}
        {applied.length > 1 ? (
          <li><bx-button part="clear-all" variant="tertiary" size="sm" onClick={this.handleClearAll}>Clear all</bx-button></li>
        ) : null}
      </ul>
    );
  }

  render(): VNode {
    const applied = this.applied ?? [];
    // The number on the Filters button is the number of tags shown, the search included.
    const hasFilters = this.slots.has('filters');
    const classes = { 'bx-filtering-and-search': true, 'bx-filtering-and-search--open': this.open && hasFilters };
    return (
      <div part="base" class={classes}>
        <div class="bx-filtering-and-search__bar">
          {this.renderSearch(hasFilters, applied.length)}
          {hasFilters ? this.renderPanel() : null}
        </div>
        {applied.length ? this.renderApplied(applied) : null}
        {this.countText ? <p part="count" class="bx-filtering-and-search__count" role="status">{this.countText}</p> : null}
        {this.slots.has() ? <div part="results" class="bx-filtering-and-search__results"><slot></slot></div> : null}
      </div>
    );
  }
}
