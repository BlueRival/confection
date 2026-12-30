// The data table without the line that counts the selected rows. It is in a file of its own because Stencil reads the settings of a
// base class only through an import.
import { Method, Prop, State, h, Watch, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../defaults';
import { Icon } from '../icon/icon';
import { CfSkeletonElement, DEFAULT_SKELETON_ROWS, lineShape, skeletonColumns, skeletonLabel } from '../skeleton';
import { marked } from '../text-kinds';
import { cellClasses, dataTableCheckbox, sortRows, drawnCell } from './data-table.helpers';
import type { DataColumn, DataRow, RowFilter, SelectedIds, SkeletonColumn, SortDirection } from './data-table.types';
import { filterRows } from './filter-rows';
import { detailRow, toggleCell, toggleHead } from './row-detail';
import { resizeObserver } from '../observers';
import { textOf } from '../language/language';
import { fieldChecked, targetOf } from '../event-target';
import { ROWS_DRAWN } from '../drawn';

const SKELETON_WIDTHS = ['', 'medium', 'short'];
// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  columns: [] as DataColumn[],
  rows: [] as DataRow[],
  filters: [] as RowFilter[],
  selectedIds: [] as SelectedIds,
  openIds: [] as SelectedIds,
};

export abstract class CfDataTableBase extends CfSkeletonElement {
  /** The columns to show, as a list. */
  @Prop({ mutable: true }) columns: DataColumn[] = [];
  /** The rows to show, as a list. */
  @Prop({ mutable: true }) rows: DataRow[] = [];
  /** Shows only the rows that pass every filter: `[{ key, values }]`, or `[{ search: true, values }]` for words in any column. A `cf-filter-bar` with `table` sets it. With `server-side` it is ignored. */
  @Prop({ mutable: true }) filters: RowFilter[] = [];
  /** The caption that names the table. */
  @Prop() caption = '';
  /** Hides the caption visually. It stays available to screen readers. */
  @Prop({ reflect: true }) hideCaption = false;
  /** Adds a checkbox to each row, a checkbox for all rows, and the bar of actions. */
  @Prop({ reflect: true }) selectable = false;
  /** Adds a button to each row that opens its detail under it. The detail is the content of the slot `detail-<id>` with the id of the row. */
  @Prop({ reflect: true }) expandable = false;
  /** The ids of the rows whose detail is open. */
  @Prop({ mutable: true }) openIds: SelectedIds = [];
  /** Keeps the header in view while the rows scroll. */
  @Prop({ reflect: true }) stickyHeader = false;
  /** Keeps the first column in view at every width. */
  @Prop({ reflect: true }) stickyFirstColumn = false;
  /** Shades every second row. */
  @Prop({ reflect: true }) striped = false;
  /** Shows that content is loading. */
  @Prop({ reflect: true }) loading = false;
  /** The number of rows that the skeleton draws while it is a skeleton. The default is 5. */
  @Prop() override skeletonRows = DEFAULT_SKELETON_ROWS;
  /** How much space a row takes: comfortable or compact. */
  @Prop({ reflect: true }) density: 'comfortable' | 'compact' = 'comfortable';
  /** The text shown when there are no rows. Without it, the text `noItems` of the language of the page: "No items to show." in English. */
  @Prop() emptyMessage?: string;
  /** Leaves sorting and filtering to the server and only announces what the reader asked for. */
  @Prop({ reflect: true }) serverSide = false;
  /** The key of the column the rows are sorted by. */
  @Prop({ mutable: true, reflect: true }) sortKey = '';
  /** The direction of the sort: ascending, descending, or none. */
  @Prop({ mutable: true, reflect: true }) sortDirection: SortDirection = 'none';
  /** The ids of the selected rows. */
  @Prop({ mutable: true }) selectedIds: SelectedIds = [];
  /** The rows in display order. The table keeps it up to date. */
  @Prop({ mutable: true }) sortedRows: DataRow[] = [];

  /** The selection changed. `detail.ids` lists the selected row ids. */
  @Event({ eventName: 'cf-change', bubbles: true, composed: true, cancelable: false }) cfChange!: EventEmitter<{
    ids: SelectedIds;
  }>;

  /** The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`. */
  @Event({ eventName: 'cf-sort', bubbles: true, composed: true, cancelable: false }) cfSort!: EventEmitter<{ key: string; direction: SortDirection }>;

  /** When the detail of a row opens. `detail.id` is the id of the row. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<{ id: string | number }>;
  /** When the detail of a row closes. `detail.id` is the id of the row. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ id: string | number }>;

  @State() hasToolbar = false;
  @State() hasFooter = false;
  @State() moreStart = false;
  @State() moreEnd = false;
  @State() status = '';

  private readonly captionId = `caption-${Math.random().toString(36).slice(2, 8)}`;
  private selectionChanged = false;
  // The rows that pass the filters, in the order the page gave.
  private passing: DataRow[] = [];
  private resizer?: ResizeObserver;
  private watched: Element | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    this.resizer = resizeObserver(() => this.measure());
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizer?.disconnect();
    this.watched = null;
  }

  // Watches the size of the table that is drawn now. A table that starts as a skeleton has none yet, and gets a new one when its data is there.
  private watchSize(): void {
    const root = this.host.shadowRoot;
    const scroller = root?.querySelector('.cf-data-table__scroller') ?? null;
    if (scroller === this.watched) {
      return;
    }
    this.watched = scroller;
    this.resizer?.disconnect();
    if (!scroller) {
      return;
    }
    this.resizer?.observe(scroller);
    const table = root?.querySelector('.cf-data-table__table');
    if (table) {
      this.resizer?.observe(table);
    }
  }

  // A selected id whose row is no longer in `rows` leaves the selection.
  @Watch('rows')
  pruneSelection(): void {
    if (!this.selectedIds.length) {
      return;
    }
    const present = new Set(this.rows.map((row) => row.id));
    const kept = this.selectedIds.filter((id) => present.has(id));
    if (kept.length === this.selectedIds.length) {
      return;
    }
    this.selectedIds = kept;
    this.selectionChanged = true;
  }

  componentWillLoad(): void {
    applyDefaults<CfDataTableBase>(this, DEFAULTS);
    this.pruneSelection();
  }

  componentWillRender(): void {
    applyDefaults<CfDataTableBase>(this, DEFAULTS);
    const sorted = !this.serverSide && this.sortKey && this.sortDirection !== 'none';
    const keys = this.columns.map(({ key }) => key);
    this.passing = this.serverSide || !this.filters.length ? this.rows : filterRows(this.rows, keys, this.filters);
    this.sortedRows = sorted ? sortRows(this.passing, this.sortKey, this.sortDirection) : this.passing;
  }

  componentDidRender(): void {
    this.host.dispatchEvent(new globalThis.Event(ROWS_DRAWN, { bubbles: true, composed: true }));
    this.watchSize();
    // Column widths come from data, so they are set on the col elements here.
    this.host.shadowRoot?.querySelectorAll<HTMLTableColElement>('col[data-key]').forEach((col) => {
      const column = this.columns.find((c) => c.key === col.dataset['key']);
      col.style.inlineSize = column?.width ?? '';
    });
    if (this.selectionChanged) {
      this.selectionChanged = false;
      this.emitSelection();
    }
    this.measure();
  }

  private readonly measure = (): void => {
    const scroller = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-data-table__scroller');
    if (!scroller) {
      return;
    }
    const offset = Math.abs(scroller.scrollLeft);
    const moreStart = offset > 1;
    const moreEnd = offset + scroller.clientWidth < scroller.scrollWidth - 1;
    if (moreStart !== this.moreStart) {
      this.moreStart = moreStart;
    }
    if (moreEnd !== this.moreEnd) {
      this.moreEnd = moreEnd;
    }
  };

  private emitSelection(): void {
    this.cfChange.emit({ ids: [...this.selectedIds] });
  }

  private setSelection(ids: SelectedIds, message: string): void {
    this.selectedIds = ids;
    this.status = message;
    this.emitSelection();
  }

  private toggleRow(id: string | number, checked: boolean): void {
    const next = checked ? [...this.selectedIds, id] : this.selectedIds.filter((x) => x !== id);
    this.setSelection(next, textOf(this.host, 'numberSelected', { count: next.length }));
  }

  // The box for all rows is for those that show. A selected row that a filter hides keeps its place in the selection.
  private toggleAll(checked: boolean): void {
    const shown = this.passing.map((row) => row.id);
    const others = this.selectedIds.filter((id) => !shown.includes(id));
    const text = checked ? 'allRowsSelected' : others.length > 0 ? 'numberSelected' : 'selectionCleared';
    this.setSelection(checked ? [...others, ...shown] : others, textOf(this.host, text, { count: checked ? shown.length : others.length }));
  }

  /** Clears the selection, fires `cf-change`, and moves focus to the select all checkbox. */
  @Method()
  async clearSelection(): Promise<void> {
    this.applyClearSelection();
  }

  private applyClearSelection(): void {
    this.setSelection([], textOf(this.host, 'selectionCleared'));
    this.host.shadowRoot?.querySelector<HTMLElement>('.cf-data-table__select-head .cf-checkbox__input')?.focus();
  }

  private readonly handleClear = (): void => this.applyClearSelection();

  private toggleDetail(id: string | number): void {
    const open = !this.openIds.includes(id);
    this.openIds = open ? [...this.openIds, id] : this.openIds.filter((x) => x !== id);
    (open ? this.cfOpen : this.cfClose).emit({ id });
  }

  // The columns of data, and the columns of boxes and buttons before them.
  private columnCount(): number {
    return this.columns.length + (this.selectable ? 1 : 0) + (this.expandable ? 1 : 0);
  }

  // Cycles ascending, descending, none.
  private cycleSort(column: DataColumn): void {
    const current = this.sortKey === column.key ? this.sortDirection : 'none';
    const next: Readonly<Record<SortDirection, SortDirection>> = { none: 'ascending', ascending: 'descending', descending: 'none' };
    const direction = next[current] ?? 'ascending';
    this.sortKey = column.key;
    this.sortDirection = direction;
    this.status = textOf(this.host, direction === 'none' ? 'sortRemoved' : direction === 'ascending' ? 'sortedAscending' : 'sortedDescending', {
      column: column.label,
    });
    this.cfSort.emit({ key: column.key, direction });
  }

  private static hasContent(event: Event): boolean {
    return targetOf(event, HTMLSlotElement)
      .assignedNodes({ flatten: true })
      .some((n) => n.nodeType === 1 || (n.textContent ?? '').trim() !== '');
  }

  private readonly handleToolbarSlot = (event: Event): void => {
    this.hasToolbar = CfDataTableBase.hasContent(event);
  };

  private readonly handleFooterSlot = (event: Event): void => {
    this.hasFooter = CfDataTableBase.hasContent(event);
  };

  private renderSelectHead(): VNode | null {
    if (!this.selectable) {
      return null;
    }
    const all = this.passing.length > 0 && this.passing.every((row) => this.selectedIds.includes(row.id));
    const some = this.selectedIds.length > 0 && !all;
    return (
      <th scope="col" class="cf-table__header-cell cf-data-table__select-head">
        <label class="cf-data-table__select-label">
          {dataTableCheckbox({
            label: textOf(this.host, 'selectAllRows'),
            checked: all,
            indeterminate: some,
            disabled: this.loading || this.passing.length === 0,
            onChange: (e) => this.toggleAll(fieldChecked(e)),
          })}
        </label>
      </th>
    );
  }

  private renderHead(): VNode {
    return (
      <thead class="cf-table__head" part="head">
        <tr class="cf-table__row">
          {this.renderSelectHead()}
          {this.expandable ? toggleHead(this.host) : null}
          {this.columns.map((column, index) => this.renderHeaderCell(column, index))}
        </tr>
      </thead>
    );
  }

  private renderHeaderCell(column: DataColumn, index: number): VNode {
    const end = Boolean(column.numeric) || column.align === 'end';
    const sorted = this.sortKey === column.key && this.sortDirection !== 'none';
    const ariaSort = column.sortable ? (sorted ? this.sortDirection : 'none') : undefined;
    const classes = {
      'cf-table__header-cell': true,
      'cf-data-table__head-cell': true,
      'cf-data-table__head-cell--first': index === 0,
      'cf-numeric-cell': end,
    };
    const iconName = !sorted ? 'sort' : this.sortDirection === 'ascending' ? 'arrow-up' : 'arrow-down';
    return (
      <th scope="col" part="header-cell" class={classes} aria-sort={ariaSort}>
        {column.sortable ? (
          <button type="button" class="cf-data-table__sort" part="sort-button" onClick={() => this.cycleSort(column)}>
            <span>{column.label}</span>
            <Icon name={iconName} class={`cf-data-table__sort-icon${sorted ? ' cf-data-table__sort-icon--active' : ''}`} />
          </button>
        ) : (
          column.label
        )}
      </th>
    );
  }

  private renderSelectCell(row: DataRow, name: string, selected: boolean): VNode | null {
    if (!this.selectable) {
      return null;
    }
    return (
      <td class="cf-table__cell cf-data-table__cell cf-data-table__cell--lead cf-data-table__select-cell">
        <label class="cf-data-table__select-label">
          {dataTableCheckbox({
            label: textOf(this.host, 'selectRow', { name }),
            checked: selected,
            onChange: (e) => this.toggleRow(row.id, fieldChecked(e)),
          })}
        </label>
      </td>
    );
  }

  private renderRows(row: DataRow): VNode[] {
    const open = this.expandable && this.openIds.includes(row.id);
    return open ? [this.renderRow(row, open), detailRow(row.id, this.columnCount())] : [this.renderRow(row, open)];
  }

  private renderRow(row: DataRow, open: boolean): VNode {
    const selected = this.selectedIds.includes(row.id);
    const name = String(row[this.columns[0]?.key ?? ''] ?? row.id);
    const classes = { 'cf-table__row': true, 'cf-data-table__row': true, 'cf-data-table__row--selected': selected, 'cf-data-table__row--open': open };
    return (
      <tr key={row.id} part="row" class={classes}>
        {this.renderSelectCell(row, name, selected)}
        {this.expandable ? toggleCell({ host: getElement(this), id: row.id, name, open, onToggle: () => this.toggleDetail(row.id) }) : null}
        {this.columns.map((column, index) => this.renderCell(row, column, index))}
      </tr>
    );
  }

  private renderCell(row: DataRow, column: DataColumn, index: number): VNode {
    const value = row[column.key];
    const content = column.render ? drawnCell(column.render(value, row)) : marked(value ?? '');
    const classes = cellClasses(column, {
      'cf-table__cell--row-header': index === 0,
      'cf-data-table__cell--first': index === 0,
      'cf-data-table__cell--lead': index === 0 && !this.selectable,
    });
    return index === 0 ? (
      <th scope="row" part="cell" class={classes} data-label={column.label}>
        {content}
      </th>
    ) : (
      <td part="cell" class={classes} data-label={column.label}>
        {content}
      </td>
    );
  }

  // The skeleton keeps the frame of the loaded table: its caption, its header row with the labels as plain text, and the rows of the loading state.
  override renderSkeleton(rows: number): VNode {
    const compact = this.density === 'compact';
    const columns: readonly SkeletonColumn[] = skeletonColumns(this.columns);
    const blockClasses = {
      'cf-data-table': true,
      'cf-data-table--compact': compact,
      'cf-data-table--striped': this.striped,
      'cf-data-table--selectable': this.selectable,
      'cf-data-table--expandable': this.expandable,
    };
    return (
      <div class={blockClasses} part="skeleton" aria-hidden="true" inert>
        <div class="cf-data-table__frame">
          <div>
            <table class={{ 'cf-table': true, 'cf-data-table__table': true, 'cf-table--compact': compact }}>
              {this.caption && !this.hideCaption ? <caption class="cf-table__caption">{this.caption}</caption> : null}
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  {this.selectable ? <th scope="col" class="cf-table__header-cell cf-data-table__select-head"></th> : null}
                  {this.expandable ? toggleHead(this.host) : null}
                  {columns.map((column, index) => (
                    <th
                      scope="col"
                      class={{
                        'cf-table__header-cell': true,
                        'cf-data-table__head-cell': true,
                        'cf-data-table__head-cell--first': index === 0,
                        'cf-numeric-cell': Boolean(column.numeric || column.align === 'end'),
                      }}
                    >
                      {skeletonLabel(column)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody class="cf-table__body">{this.renderSkeletonRows(rows, columns)}</tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Rows of shapes, each cell as a cell of data is: the same classes, the first cell the header of its row, and the name of its column.
  private renderSkeletonRows(count: number, columns: readonly SkeletonColumn[]): VNode[] {
    return Array.from({ length: count }, (_, r) => (
      <tr class="cf-table__row cf-data-table__row" aria-hidden="true" data-skeleton-row>
        {this.selectable ? (
          <td class="cf-table__cell cf-data-table__cell cf-data-table__cell--lead cf-data-table__select-cell">
            <span class="cf-data-table__skeleton cf-data-table__skeleton--box"></span>
          </td>
        ) : null}
        {this.expandable ? <td class="cf-table__cell cf-data-table__cell cf-data-table__toggle-cell"></td> : null}
        {columns.map((column, c) => this.renderSkeletonCell(column, c, r))}
      </tr>
    ));
  }

  private renderSkeletonCell(column: SkeletonColumn, index: number, row: number): VNode {
    const classes = cellClasses(column, {
      'cf-table__cell--row-header': index === 0,
      'cf-data-table__cell--first': index === 0,
      'cf-data-table__cell--lead': index === 0 && !this.selectable,
    });
    const shape = lineShape(SKELETON_WIDTHS[(row + index) % SKELETON_WIDTHS.length]);
    return index === 0 ? (
      <th scope="row" class={classes} data-label={column.label}>
        {shape}
      </th>
    ) : (
      <td class={classes} data-label={column.label}>
        {shape}
      </td>
    );
  }

  private renderEmpty(): VNode {
    return (
      <tr class="cf-table__row">
        <td colSpan={this.columnCount()} part="empty" class="cf-table__cell cf-data-table__empty">
          <div class="cf-data-table__empty-content">
            <Icon name="document" class="cf-data-table__empty-icon" />
            <p class="cf-data-table__empty-message">{this.emptyMessage ?? textOf(getElement(this), 'noItems')}</p>
          </div>
        </td>
      </tr>
    );
  }

  private renderBody(): VNode[] | VNode {
    if (this.loading) {
      return this.renderSkeletonRows(DEFAULT_SKELETON_ROWS, this.columns);
    }
    if (this.sortedRows.length === 0) {
      return this.renderEmpty();
    }
    return this.sortedRows.flatMap((row) => this.renderRows(row));
  }

  private renderBulkBar(): VNode | null {
    const count = this.selectedIds.length;
    if (!this.selectable || count === 0) {
      return null;
    }
    return (
      <div key="bulk" class="cf-data-table__bulk" part="bulk-bar">
        <span class="cf-data-table__bulk-count">{textOf(this.host, 'numberSelected', { count })}</span>
        <div class="cf-data-table__bulk-actions">
          <slot name="bulk-actions"></slot>
        </div>
        <button type="button" class="cf-button cf-button--tertiary cf-button--sm cf-data-table__bulk-clear" onClick={this.handleClear}>
          {textOf(this.host, 'clearSelection')}
        </button>
      </div>
    );
  }

  private renderTable(compact: boolean): VNode {
    return (
      <table
        class={{ 'cf-table': true, 'cf-data-table__table': true, 'cf-table--compact': compact }}
        part="table"
        aria-busy={this.loading ? 'true' : 'false'}
      >
        {this.caption ? (
          <caption id={this.captionId} part="caption" class={this.hideCaption ? 'cf-visually-hidden-text' : 'cf-table__caption'}>
            {this.caption}
          </caption>
        ) : null}
        <colgroup>
          {this.selectable ? <col /> : null}
          {this.expandable ? <col /> : null}
          {this.columns.map((column) => (
            <col data-key={column.key} />
          ))}
        </colgroup>
        {this.renderHead()}
        <tbody class="cf-table__body">{this.renderBody()}</tbody>
      </table>
    );
  }

  renderLoaded(): VNode {
    const compact = this.density === 'compact';
    const blockClasses = {
      'cf-data-table': true,
      'cf-data-table--compact': compact,
      'cf-data-table--striped': this.striped,
      'cf-data-table--selectable': this.selectable,
      'cf-data-table--expandable': this.expandable,
      'cf-data-table--sticky-header': this.stickyHeader,
      'cf-data-table--sticky-first-column': this.stickyFirstColumn,
    };
    const frameClasses = {
      'cf-data-table__frame': true,
      'cf-data-table__frame--more-start': this.moreStart,
      'cf-data-table__frame--more-end': this.moreEnd,
    };
    return (
      <div class={blockClasses} part="base">
        <div key="toolbar" class={{ 'cf-data-table__toolbar': true, 'cf-data-table__toolbar--empty': !this.hasToolbar }} part="toolbar">
          <slot name="toolbar" onSlotchange={this.handleToolbarSlot}></slot>
        </div>
        {this.renderBulkBar()}
        <div key="status" class="cf-visually-hidden-text" role="status" aria-live="polite">
          {this.loading ? textOf(getElement(this), 'loading') : this.status}
        </div>
        <div key="frame" class={frameClasses} part="frame">
          <div
            class="cf-data-table__scroller"
            part="scroller"
            role="region"
            tabindex={0}
            aria-labelledby={this.caption ? this.captionId : undefined}
            aria-label={this.caption ? undefined : textOf(this.host, 'dataTable')}
            onScroll={this.measure}
          >
            {this.renderTable(compact)}
          </div>
        </div>
        <div key="footer" class={{ 'cf-data-table__footer': true, 'cf-data-table__footer--empty': !this.hasFooter }} part="footer">
          <slot name="footer" onSlotchange={this.handleFooterSlot}></slot>
        </div>
      </div>
    );
  }
}
