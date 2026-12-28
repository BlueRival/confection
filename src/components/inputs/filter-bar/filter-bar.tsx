// The row of filter controls above a data list. It renders the button and the filter bar inside its shadow root, and the drawer on narrow containers.
import { Component, Element, State, Prop, Watch, forceUpdate, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { ActiveFilter, FilterDetail } from './filter-bar.types';
import { FIELD_DRAWN, ROWS_DRAWN } from '../../../shared/drawn';
import { countsOf, FilteredTable } from './filter-bar.table';
import { resizeObserver } from '../../../shared/observers';
import { textOf } from '../../../shared/language/language';
import type { Printable } from '../../../shared/printable';

// The container width, in pixels, from which the filters sit in the bar. This is the `container.wide` token value.
const WIDE = 800;

// The typing of a slot element in JSX allows no `part` or `class`, so these are given as a spread.
const SEARCH_SLOT = { part: 'search', class: 'cf-filter-bar__search' };
const FILTERS_SLOT = { part: 'filters', class: 'cf-filter-bar__filters' };
const STACKED_SLOT = { class: 'cf-filter-bar__filters cf-filter-bar__filters--stacked' };

interface OptionEntry {
  value?: Printable;
  label?: Printable;
  options?: Printable | readonly OptionEntry[];
}

const entries = (list: Printable | readonly OptionEntry[]): readonly OptionEntry[] =>
  Array.isArray(list) ? list.filter((item): item is OptionEntry => typeof item === 'object' && item !== null) : [];

const flatOptions = (options: Printable | readonly OptionEntry[]): readonly OptionEntry[] =>
  entries(options).flatMap((entry) => (entry.options ? entries(entry.options) : [entry]));

// The text of the option of a native select that has this value. Its options are a collection of elements, not a list of entries.
const nativeWords = (select: HTMLSelectElement, value: Printable): string | undefined =>
  Array.from(select.options)
    .find((option) => option.value === value)
    ?.textContent?.trim();

// The text a control's own method gives for a value, such as `labelFor`, or undefined when it has no such method.
const asked = (control: Element, method: string, value: Printable): string | undefined => {
  const fn = Reflect.get(control, method);
  const text = typeof fn === 'function' ? fn.call(control, value) : undefined;
  return typeof text === 'string' && text ? text : undefined;
};

// The words for a value of a control: the label of its option when it has options, else the value.
const wordsFor = (control: Element, value: Printable): string => {
  if (control instanceof HTMLSelectElement) {
    return nativeWords(control, value) ?? String(value);
  }
  const named = asked(control, 'labelFor', value);
  if (named) {
    return named;
  }
  const option = flatOptions(Reflect.get(control, 'options')).find((o) => o.value === value);
  if (option) {
    return String(option.label);
  }
  return asked(control, 'labelOf', value) ?? String(value);
};

// The text of a setting of a control, or an empty string when it has none.
const attributeOf = (control: Element, name: string): string => {
  const value = Reflect.get(control, name);
  return typeof value === 'string' ? value : '';
};

const named = (el: Element): Element[] => (el.matches('[name]') ? [el] : Array.from(el.querySelectorAll('[name]')));

/**
 * A filter bar lets a person narrow down a long list. You put a search field and other fields in it, and the bar does the rest: it shows what is
 * filtered now as tags that can be removed, with a "Clear all" button and the number of results, and it moves the fields into a drawer when there is
 * little room.
 *
 * With `table`, the bar also filters a `cf-data-table` by itself and counts its rows: the `name` of each field is the key of a column, and the search
 * looks in all columns. Without `table`, the page decides which records match: it listens to `cf-filters-change` and sets `count` and `total`.
 *
 * The controls are `cf-select`, `cf-combobox`, `cf-multiselect`, `cf-text-input`, or a native control. A filter is
 * active when its value is not empty. A `cf-multiselect` makes one tag for each chosen value. The bar listens to the
 * `input` and `change` events of the controls.
 *
 * @slot search - The search field.
 * @slot - The filter controls.
 * @fires cf-filters-change - When a control changes, or the user removes a tag or chooses Clear all. `detail.filters`
 *   lists the active filters as `{ name, label, value, text, search }`.
 * @part bar - The block around the bar and what is under it.
 * @part search - The search slot.
 * @part filters - The filters slot, in the bar.
 * @part filters-button - The button that opens the filters on a narrow container.
 * @part applied - The list of applied filter tags.
 * @part tag - One applied filter tag, a button that removes the filter.
 * @part icon - Each icon it shows.
 * @part clear-all - The Clear all button.
 * @part count - The result count.
 * @part drawer - The drawer that holds the filters on a narrow container.
 */
@Component({
  tag: 'cf-filter-bar',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'filter-bar.css',
    'filter-bar.host.css',
  ],
  shadow: true,
})
export class CfFilterBar {
  @Element() host!: HTMLElement;

  /** The table that the bar filters, as a CSS selector such as `#projects`. The bar then counts the results too. */
  @Prop() table?: string;
  /** The number of results the page shows now. */
  @Prop() count?: number;
  /** The number of results there are without a filter. */
  @Prop() total?: number;
  /** What the results are, in the plural, such as projects. Without it, the text `results` of the language of the page: "results" in English. */
  @Prop() noun?: string;
  /** How long to wait after typing before searching, in milliseconds. */
  @Prop() debounce = 0;

  @State() _wide = true;
  @State() _open = false;
  @State() _filters: ActiveFilter[] = [];
  // What the filtered table counts, or nothing without one.
  @State() _counts: { count?: number; total?: number } = {};
  /** When a control changes, or the user removes a tag or chooses Clear all. `detail.filters` lists the active filters as `{ name, label, value, text, search }`. */
  @Event({ eventName: 'cf-filters-change', bubbles: true, composed: true, cancelable: false }) cfFiltersChange!: EventEmitter<{
    filters: FilterDetail[];
  }>;

  private timer = 0;
  private readonly filtered = new FilteredTable();
  private resizeObserver?: ResizeObserver;
  // Where focus goes after the next render: the index of a removed tag, or the search field.
  private focusAfter: number | 'search' | null = null;

  private readonly handleControl = (): void => {
    this.refresh();
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.fire(), this.debounce);
  };

  connectedCallback(): void {
    this.host.addEventListener('input', this.handleControl);
    this.host.addEventListener('change', this.handleControl);
    this.host.addEventListener(FIELD_DRAWN, this.refresh);
    this.resizeObserver = resizeObserver(([entry]) => {
      if (entry) {
        this._wide = entry.contentRect.width >= WIDE;
      }
    });
    this.resizeObserver.observe(this.host);
    // The table may come into the page after the bar, so the bar hears it from the document.
    document.addEventListener(ROWS_DRAWN, this.filterTable);
  }

  disconnectedCallback(): void {
    this.host.removeEventListener('input', this.handleControl);
    this.host.removeEventListener('change', this.handleControl);
    this.host.removeEventListener(FIELD_DRAWN, this.refresh);
    this.resizeObserver?.disconnect();
    document.removeEventListener(ROWS_DRAWN, this.filterTable);
    clearTimeout(this.timer);
  }

  // The controls in the search slot, then the filter slot, in the order they show on screen.
  get controls(): Array<{ control: Element; search: boolean }> {
    const slotted = (selector: string): Element[] =>
      this.host.shadowRoot?.querySelector<HTMLSlotElement>(selector)?.assignedElements({ flatten: true }) ?? [];
    return [
      ...slotted('slot[name="search"]')
        .flatMap(named)
        .map((control) => ({ control, search: true })),
      ...slotted('slot:not([name])')
        .flatMap(named)
        .map((control) => ({ control, search: false })),
    ];
  }

  private entryFor(control: Element, search: boolean, value: ActiveFilter['value'], words: string, key: string): ActiveFilter {
    const name = attributeOf(control, 'name') || (control.getAttribute('name') ?? '');
    const label = search ? textOf(this.host, 'search') : attributeOf(control, 'label') || control.getAttribute('aria-label') || name;
    return { name, label, value, words, text: `${label}: ${words}`, search, control, key };
  }

  // Reads every control and rebuilds the list of active filters: after a person changes a control, and after the page sets one by code.
  private readonly refresh = (): void => {
    const filters: ActiveFilter[] = [];
    for (const { control, search } of this.controls) {
      const values = Reflect.get(control, 'values');
      const value = Reflect.get(control, 'value');
      const name = attributeOf(control, 'name') || (control.getAttribute('name') ?? '');
      if (Array.isArray(values)) {
        for (const v of values) {
          filters.push(this.entryFor(control, search, v, wordsFor(control, v), `${name}:${String(v)}`));
        }
      } else if (value !== undefined && value !== '' && value !== null) {
        filters.push(this.entryFor(control, search, value, search ? String(value) : wordsFor(control, value), name));
      }
    }
    this._filters = filters;
    this.filterTable();
  };

  @Watch('table')
  tableChanged(): void {
    this.filterTable();
  }

  // Gives the table the filters, and reads how many rows are left.
  private readonly filterTable = (): void => {
    const counts = countsOf(this.filtered.filter(this.host, this.table, this._filters));
    if (counts.count !== this._counts.count || counts.total !== this._counts.total) {
      this._counts = counts;
    }
  };

  private fire(): void {
    const filters: FilterDetail[] = this._filters.map(({ name, label, value, text, search }) => ({ name, label, value, text, search }));
    this.cfFiltersChange.emit({ filters });
  }

  // Sets a control back to no filter and tells the page through the control's own events.
  private reset(filter: ActiveFilter): void {
    const { control, value } = filter;
    const values = Reflect.get(control, 'values');
    if (Array.isArray(values)) {
      Reflect.set(
        control,
        'values',
        values.filter((v) => v !== value),
      );
    } else {
      Reflect.set(control, 'value', '');
    }
    control.dispatchEvent(new globalThis.Event('input', { bubbles: true, composed: true }));
    control.dispatchEvent(new globalThis.Event('change', { bubbles: true }));
  }

  private focusSearch(): void {
    const first = this.controls[0]?.control;
    if (first instanceof HTMLElement) {
      first.focus();
    }
  }

  // Focus moves once the bar has drawn the new list of tags, which the forced render guarantees.
  private removeFilter(index: number): void {
    const filter = this._filters[index];
    if (!filter) {
      return;
    }
    this.reset(filter);
    this.focusAfter = index;
    forceUpdate(this.host);
  }

  private clearAll(): void {
    for (const filter of this._filters) {
      this.reset(filter);
    }
    this.focusAfter = 'search';
    forceUpdate(this.host);
  }

  componentDidRender(): void {
    const target = this.focusAfter;
    this.focusAfter = null;
    if (target === null) {
      return;
    }
    const tags = Array.from(this.host.shadowRoot?.querySelectorAll<HTMLElement>('.cf-filter-bar__tag') ?? []);
    const tag = typeof target === 'number' ? tags[Math.min(target, tags.length - 1)] : undefined;
    if (tag) {
      tag.focus();
    } else {
      this.focusSearch();
    }
  }

  private get counts(): { count?: number; total?: number } {
    return { count: this._counts.count ?? this.count, total: this._counts.total ?? this.total };
  }

  // "12 of 36 projects", "36 projects", or "No projects match".
  get countText(): string {
    const { count, total } = this.counts;
    const noun = this.noun ?? textOf(this.host, 'results');
    if (total === undefined && count === undefined) {
      return '';
    }
    if (count === 0 && this._filters.length) {
      return textOf(this.host, 'noneMatch', { noun });
    }
    if (count === undefined || total === undefined || count === total) {
      return textOf(this.host, 'countOfNoun', { count: count ?? total ?? 0, noun });
    }
    return textOf(this.host, 'countOfTotal', { count: count ?? 0, total, noun });
  }

  // The number on the Filters button is the number of tags the bar shows: the search counts as one.
  get filterCount(): number {
    return this._filters.length;
  }

  private renderTags() {
    if (!this._filters.length) {
      return null;
    }
    const showClear = this._filters.length >= 2 || this._filters.some((f) => f.search);
    return (
      <div class="cf-filter-bar__summary">
        <ul part="applied" class="cf-filter-bar__applied" aria-label={textOf(this.host, 'appliedFilters')}>
          {this._filters.map((f, i) => (
            <li>
              <button
                part="tag"
                type="button"
                class="cf-filter-bar__tag"
                aria-label={textOf(this.host, 'removeFilter', { filter: f.text })}
                onClick={() => this.removeFilter(i)}
              >
                <span class="cf-filter-bar__tag-text">{f.text}</span>
                <Icon name="close" class="cf-filter-bar__tag-icon" />
              </button>
            </li>
          ))}
        </ul>
        {showClear ? (
          <button part="clear-all" type="button" class="cf-button cf-button--tertiary cf-button--sm" onClick={() => this.clearAll()}>
            {textOf(this.host, 'clearAll')}
          </button>
        ) : null}
      </div>
    );
  }

  private renderFilters() {
    const n = this.filterCount;
    return this._wide ? (
      <slot {...FILTERS_SLOT} onSlotchange={this.refresh}></slot>
    ) : (
      <button
        part="filters-button"
        type="button"
        class="cf-button cf-button--secondary"
        aria-haspopup="dialog"
        aria-expanded={this._open ? 'true' : 'false'}
        onClick={() => {
          this._open = true;
        }}
      >
        <Icon name="filter" class="cf-button__icon" />
        <span>{n ? textOf(this.host, 'filtersCount', { count: n }) : textOf(this.host, 'filters')}</span>
      </button>
    );
  }

  private renderDrawer() {
    if (this._wide) {
      return null;
    }
    const { count } = this.counts;
    const results = count === undefined ? textOf(this.host, 'showResults') : textOf(this.host, 'showCountResults', { count });
    return (
      <cf-drawer
        part="drawer"
        heading={textOf(this.host, 'filters')}
        open={this._open}
        onCf-close={() => {
          this._open = false;
        }}
      >
        <slot {...STACKED_SLOT} onSlotchange={this.refresh}></slot>
        <button
          slot="footer"
          type="button"
          class="cf-button cf-button--primary"
          onClick={() => {
            this._open = false;
          }}
        >
          {results}
        </button>
      </cf-drawer>
    );
  }

  render() {
    const countText = this.countText;
    return (
      <div part="bar" class={{ 'cf-filter-bar': true, 'cf-filter-bar--wide': this._wide }}>
        <div class="cf-filter-bar__row" role="search">
          <slot name="search" {...SEARCH_SLOT} onSlotchange={this.refresh}></slot>
          {this.renderFilters()}
        </div>
        {this.renderDrawer()}
        {this.renderTags()}
        {countText ? (
          <p part="count" class="cf-filter-bar__count" role="status">
            {countText}
          </p>
        ) : null}
      </div>
    );
  }
}
