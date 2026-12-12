// Implements components/table/spec.md, spec version 0.3.0. Renders the css-elements table, table caption, table totals
// row, and numeric cell inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { BxSkeletonElement, DEFAULT_SKELETON_ROWS, lineShape, skeletonColumns, skeletonLabel } from '../../../shared/skeleton';
import type { SkeletonKind } from '../../../shared/skeleton';
import { cellContent } from './table.helpers';
import type { TableCell, TableColumn } from './table.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  columns: [] as TableColumn[],
  rows: [] as TableCell[][],
  totals: [] as TableCell[],
};

/**
 * A table shows rows and columns of read-only data under a header row. The caption, its note, and the label of the
 * totals row are attributes. The column names, the rows, and the values of the totals row are properties.
 *
 * `columns` is [{ label, numeric }]. `rows` is an array of rows, and a row is an array of cells, one for each column.
 * The first cell of a row names the row. A cell is a text, a number, or an object: `{ text, tone }` is a status pill
 * (`neutral`, `info`, `success`, `warning`, or `error`), `{ amount, direction, sentiment }` is a delta indicator,
 * `{ text, href }` is a link, and `{ slot }` holds a tag or other content of your own. `totals` is the values of the totals
 * row for the columns after the first.
 *
 * A cell that holds a tag, a control, or a chart names a slot, and the children of the table that have that slot name
 * are drawn in the cell. Name the slot `<column>-<row>`, for example `status-api-gateway`, so that the markup reads as a
 * table. Children with the same slot name share the cell. A slot name that no cell uses draws nothing. For example, the
 * cell `{ slot: 'action-api-gateway' }` shows `<bx-button slot="action-api-gateway">Restart</bx-button>`. The slot names
 * are chosen by the author, so the element declares no named slot.
 *
 * @part wrapper - The scroll region around the table. It has a name and takes keyboard focus.
 * @part table - The table.
 * @part caption - The caption.
 * @part caption-title - The title of the caption.
 * @part caption-note - The note under the title of the caption.
 * @part head - The group that holds the header row.
 * @part header-cell - A column header cell.
 * @part body - The group that holds the data rows.
 * @part row - A data row.
 * @part cell - A data cell.
 * @part foot - The group that holds the totals row.
 * @part totals - The totals row.
 * @part skeleton - The placeholder shapes, drawn while the data loads.
 */
@Component({
  tag: 'bx-table',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'table.css', '../table-caption/table-caption.css', '../table-totals-row/table-totals-row.css',
    '../numeric-cell/numeric-cell.css', '../../status/status-pill/status-pill.css', '../../actions/link/link.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'table.host.css',
  ],
  shadow: true,
})
export class BxTable extends BxSkeletonElement {
  @Element() host!: HTMLElement;

  /** The caption that names the table. */
  @Prop() caption = '';
  /** A note on the unit, the period, or the source, under the caption. */
  @Prop() captionNote = '';
  /** Puts the caption at the end of the table. */
  @Prop({ reflect: true }) captionEnd = false;
  /** The accessible name of the scroll region. The default is the caption followed by "scrollable". */
  @Prop() label = '';
  /** Shades every second row. */
  @Prop({ reflect: true }) striped = false;
  /** Uses less space for each row. */
  @Prop({ reflect: true }) compact = false;
  /** Draws each row as a block on a narrow page. */
  @Prop({ reflect: true }) stacked = false;
  /** The header of the totals row. */
  @Prop() totalsLabel = '';
  /** Draws the totals row as a subtotal. */
  @Prop({ reflect: true }) subtotal = false;
  /** The columns to show, as a list. */
  @Prop({ mutable: true }) columns: TableColumn[] = [];
  /** The rows to show, as a list. */
  @Prop({ mutable: true }) rows: TableCell[][] = [];
  /** The values of the totals row, one for each column. */
  @Prop({ mutable: true }) totals: TableCell[] = [];
  /** The number of rows that the skeleton draws while it is a skeleton. The default is 5. */
  @Prop() override skeletonRows = DEFAULT_SKELETON_ROWS;

  protected override skeletonKind: SkeletonKind = 'rows';

  componentWillRender(): void {
    applyDefaults<BxTable>(this, DEFAULTS);
  }

  private tableClasses(): Record<string, boolean> {
    return { 'bx-table': true, 'bx-table--striped': this.striped, 'bx-table--compact': this.compact, 'bx-table--stacked': this.stacked };
  }

  private captionClasses(): Record<string, boolean> {
    return { 'bx-table-caption': true, 'bx-table__caption': true, 'bx-table-caption--end': this.captionEnd };
  }

  // The skeleton keeps the frame of the loaded table: its caption, its header row, and the padding and borders of its rows, with a shape in each cell.
  override renderSkeleton(rows: number): VNode {
    const columns: readonly TableColumn[] = skeletonColumns(this.columns);
    return (
      <div part="skeleton" class="bx-table__wrapper" aria-hidden="true" inert>
        <table class={this.tableClasses()}>
          {this.caption ? (
            <caption class={this.captionClasses()}>
              <span class="bx-table-caption__title">{this.caption}</span>
              {this.captionNote ? <span class="bx-table-caption__note">{this.captionNote}</span> : null}
            </caption>
          ) : null}
          <thead class="bx-table__head"><tr class="bx-table__row">
            {columns.map((column) => <th scope="col" class={{ 'bx-table__header-cell': true, 'bx-numeric-cell': Boolean(column.numeric) }}>{skeletonLabel(column)}</th>)}
          </tr></thead>
          <tbody class="bx-table__body">
            {Array.from({ length: rows }, () => (
              <tr class="bx-table__row" data-skeleton-row>
                {columns.map((column, index) => (index === 0
                  ? <th scope="row" class="bx-table__cell bx-table__cell--row-header" data-label={column.label}>{lineShape()}</th>
                  : <td class={{ 'bx-table__cell': true, 'bx-numeric-cell': Boolean(column.numeric) }} data-label={column.label}>{lineShape()}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  private renderCaption(): VNode | null {
    if (!this.caption) return null;
    return (
      <caption part="caption" class={this.captionClasses()}>
        <span part="caption-title" class="bx-table-caption__title">{this.caption}</span>
        {this.captionNote ? <span part="caption-note" class="bx-table-caption__note">{this.captionNote}</span> : null}
      </caption>
    );
  }

  private renderRow(row: TableCell[]): VNode {
    return (
      <tr part="row" class="bx-table__row" role="row">
        {this.columns.map((column, index) => (index === 0
          ? <th part="cell" scope="row" class="bx-table__cell bx-table__cell--row-header" data-label={column.label} role="rowheader">{cellContent(row[index])}</th>
          : <td part="cell" class={{ 'bx-table__cell': true, 'bx-numeric-cell': Boolean(column.numeric) }} data-label={column.label} role="cell">{cellContent(row[index])}</td>))}
      </tr>
    );
  }

  private renderTotals(): VNode {
    const classes = { 'bx-table-totals-row': true, 'bx-table-totals-row--subtotal': this.subtotal, 'bx-table-totals-row--compact': this.compact };
    return (
      <tfoot part="foot" class="bx-table__foot" role="rowgroup">
        <tr part="totals" class={classes} role="row">
          <th scope="row" class="bx-table-totals-row__label" role="rowheader">{this.totalsLabel}</th>
          {this.columns.slice(1).map((column, index) => (
            <td class={column.numeric ? 'bx-table-totals-row__value' : 'bx-table-totals-row__cell'} data-label={column.label} role="cell">{cellContent(this.totals[index])}</td>
          ))}
        </tr>
      </tfoot>
    );
  }

  override renderLoaded(): VNode {
    // A table in a narrow container takes the stacked form, which drops its table semantics in some browsers, so every table restates the roles on every element.
    const hasTotals = Boolean(this.totalsLabel) || this.totals.length > 0;
    return (
      <div part="wrapper" class="bx-table__wrapper" tabindex={0} role="region"
        aria-label={this.label || (this.caption ? `${this.caption}, scrollable` : 'Table, scrollable')}>
        <table part="table" class={this.tableClasses()} role="table">
          {this.renderCaption()}
          <thead part="head" class="bx-table__head" role="rowgroup">
            <tr class="bx-table__row" role="row">
              {this.columns.map((column) => (
                <th part="header-cell" scope="col" class={{ 'bx-table__header-cell': true, 'bx-numeric-cell': Boolean(column.numeric) }} role="columnheader">{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody part="body" class="bx-table__body" role="rowgroup">
            {this.rows.map((row) => this.renderRow(row))}
          </tbody>
          {hasTotals ? this.renderTotals() : null}
        </table>
      </div>
    );
  }
}
