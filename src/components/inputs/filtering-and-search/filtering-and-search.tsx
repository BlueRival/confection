// Filtering and search narrows a list. It renders the filtering and search bar inside its shadow root.
import { Component, Element, Event, Method, Prop, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { AppliedFilter } from './filtering-and-search.types';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

// The typing of a slot element in JSX allows no `class`, so it is given as a spread.
const FILTERS_SLOT = { class: 'cf-filtering-and-search__filters' };

interface PendingFocus {
  index?: number;
  search?: boolean;
}

/**
 * Filtering and search narrows a list. It draws the search field, the Filters button and panel, the applied filter
 * tags, Clear all, and the result count. The page keeps the data: it filters the records, sets `applied` and
 * `count-text`, and puts the results (a table or a list) between the tags.
 *
 * The controls of the filters, usually `cf-select`, go in the `filters` slot. On a narrow container they sit in a
 * panel that the Filters button opens. On a wide container they sit in the bar. A tag with the key `q` stands for the
 * search. The Filters button counts every tag, the search tag too.
 *
 * @slot - The results: a `cf-data-table` or another list.
 * @slot filters - The filter controls, such as `cf-select`. Not drawn when empty.
 * @fires cf-search-change - On each change of the search text. `detail.value` is the text.
 * @fires cf-filter-remove - When the user removes an applied tag. `detail.key` is the key of the tag.
 * @fires cf-clear-all - When the user chooses Clear all.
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
  tag: 'cf-filtering-and-search',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'filtering-and-search.css',
    'filtering-and-search.host.css',
  ],
  shadow: true,
})
export class CfFilteringAndSearch {
  @Element() host!: HTMLElement;

  /** On each change of the search text. `detail.value` is the text. */
  @Event({ eventName: 'cf-search-change', bubbles: true, composed: true, cancelable: false }) cfSearchChange!: EventEmitter<{ value: string }>;
  /** When the user removes an applied tag. `detail.key` is the key of the tag. */
  @Event({ eventName: 'cf-filter-remove', bubbles: true, composed: true, cancelable: false }) cfFilterRemove!: EventEmitter<{ key: string }>;
  /** When the user chooses Clear all. */
  @Event({ eventName: 'cf-clear-all', bubbles: true, composed: true, cancelable: false }) cfClearAll!: EventEmitter<Record<string, never>>;

  /** The search text. */
  @Prop({ mutable: true }) q = '';
  /** The label of the search field. Without it, the text `search` of the language of the page: "Search" in English. */
  @Prop() searchLabel?: string;
  /** Text shown in the empty search field. */
  @Prop() searchPlaceholder = '';
  /** The text that states how many results there are. */
  @Prop() countText = '';
  /** The text of the button that closes the filters on a narrow page. Without it, the text `closeFilters` of the language of the page: "Close filters" in English. */
  @Prop() doneLabel?: string;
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
    this.host.shadowRoot?.querySelector<HTMLElement>('[part="search"] cf-text-input')?.focus();
  }

  private readonly handleSearch = (event: Event): void => {
    this.q = targetOf(event, HTMLInputElement).value;
    this.cfSearchChange.emit({ value: this.q });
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
    if (this.appliedChanged) {
      this.pendingFocus = target;
    }
  }

  private removeTag(key: string, index: number): void {
    this.fireAndExpect(() => this.cfFilterRemove.emit({ key }), { index });
  }

  private readonly handleClearAll = (): void => {
    this.fireAndExpect(() => this.cfClearAll.emit({}), { search: true });
  };

  private readonly handleToggle = (): void => {
    this.open = !this.open;
    if (this.open) {
      this.panelFocusWanted = true;
    }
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
    if (!this.pendingFocus || !this.appliedChanged) {
      return;
    }
    const { index = 0, search } = this.pendingFocus;
    this.pendingFocus = null;
    const tags = [...(this.host.shadowRoot?.querySelectorAll<HTMLElement>('[part="tag"]') ?? [])];
    if (search || !tags.length) {
      void this.focusSearch();
    } else {
      tags[Math.min(index, tags.length - 1)]?.focus();
    }
  }

  private renderSearch(hasFilters: boolean, filterCount: number): VNode {
    return (
      <div part="search" class="cf-filtering-and-search__search" role="search">
        <cf-text-input
          class="cf-filtering-and-search__search-field"
          label={this.searchLabel ?? textOf(this.host, 'search')}
          type="search"
          placeholder={this.searchPlaceholder || undefined}
          value={this.q}
          onInput={this.handleSearch}
        ></cf-text-input>
        {hasFilters ? (
          <button
            part="filters-button"
            type="button"
            class="cf-button cf-button--secondary cf-filtering-and-search__filters-button"
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls="filters-panel"
            onClick={this.handleToggle}
          >
            <Icon name="filter" class="cf-button__icon" />
            {filterCount ? textOf(this.host, 'filtersCount', { count: filterCount }) : textOf(this.host, 'filters')}
          </button>
        ) : null}
      </div>
    );
  }

  private renderPanel(): VNode {
    return (
      <div part="panel" class="cf-filtering-and-search__panel" id="filters-panel" onKeyDown={this.handlePanelKeydown}>
        <slot name="filters" {...FILTERS_SLOT}></slot>
        <cf-button part="done" class="cf-filtering-and-search__panel-done" onClick={this.handleDone}>
          {this.doneLabel ?? textOf(this.host, 'closeFilters')}
        </cf-button>
      </div>
    );
  }

  private renderApplied(applied: AppliedFilter[]): VNode {
    return (
      <ul part="applied" class="cf-filtering-and-search__applied" aria-label={textOf(this.host, 'appliedFilters')}>
        {applied.map((tag, index) => (
          <li key={tag.key}>
            <button
              part="tag"
              type="button"
              class="cf-filtering-and-search__tag"
              aria-label={textOf(this.host, 'removeFilter', { filter: tag.label })}
              onClick={() => this.removeTag(tag.key, index)}
            >
              <span class="cf-filtering-and-search__tag-label">{tag.label}</span>
              <Icon name="close" class="cf-filtering-and-search__tag-icon" />
            </button>
          </li>
        ))}
        {applied.length > 1 ? (
          <li>
            <cf-button part="clear-all" variant="tertiary" size="sm" onClick={this.handleClearAll}>
              {textOf(this.host, 'clearAll')}
            </cf-button>
          </li>
        ) : null}
      </ul>
    );
  }

  render(): VNode {
    const applied = this.applied ?? [];
    // The number on the Filters button is the number of tags shown, the search included.
    const hasFilters = this.slots.has('filters');
    const classes = { 'cf-filtering-and-search': true, 'cf-filtering-and-search--open': this.open && hasFilters };
    return (
      <div part="base" class={classes}>
        <div class="cf-filtering-and-search__bar">
          {this.renderSearch(hasFilters, applied.length)}
          {hasFilters ? this.renderPanel() : null}
        </div>
        {applied.length ? this.renderApplied(applied) : null}
        {this.countText ? (
          <p part="count" class="cf-filtering-and-search__count" role="status">
            {this.countText}
          </p>
        ) : null}
        {this.slots.has() ? (
          <div part="results" class="cf-filtering-and-search__results">
            <slot></slot>
          </div>
        ) : null}
      </div>
    );
  }
}
