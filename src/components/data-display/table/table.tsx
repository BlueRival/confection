// Implements components/table/spec.md, spec version 0.3.0. Renders the css-elements table, table caption, table totals
// row, and numeric cell inside its shadow root.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { CfSkeletonElement, DEFAULT_SKELETON_ROWS, lineShape, skeletonColumns, skeletonLabel } from '../../../shared/skeleton';
import { restHeight, setSplitter, type Pieces, type SheetBreak } from '../../../shared/sheet-parts';
import { cellContent, dataCell, fillOf } from './table.helpers';
import type { TableCell, TableColumn } from './table.types';
import { textOf } from '../../../shared/language/language';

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
 * The first cell of a row names the row. A cell is a text, a number, or an object: `{ text, tone }` is a tag
 * (`neutral`, `info`, `success`, `warning`, or `error`), `{ amount, direction, sentiment }` is a tag with the direction of the change,
 * `{ text, href }` is a link, and `{ slot }` holds a tag or other content of your own. `totals` is the values of the totals
 * row for the columns after the first.
 *
 * With `fill-cells`, a cell with a `tone` is filled with the color of the tone, for a table whose cells say a state for each pair of a row and a column.
 * Its `icon` stands before its text, and `iconOnly` shows the icon alone: the text is still read aloud.
 *
 * A cell that holds a tag, a control, or a chart names a slot, and the children of the table that have that slot name
 * are drawn in the cell. Name the slot `<column>-<row>`, for example `status-api-gateway`, so that the markup reads as a
 * table. Children with the same slot name share the cell. A slot name that no cell uses draws nothing. For example, the
 * cell `{ slot: 'action-api-gateway' }` shows `<cf-button slot="action-api-gateway">Restart</cf-button>`. The slot names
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
  tag: 'cf-table',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'table.css',
    'table-on-sheets.css',
    'table-filled.css',
    '../../actions/link/link.css',
    '../../../shared/skeleton-shape.css',
    'table.host.css',
  ],
  shadow: true,
})
export class CfTable extends CfSkeletonElement {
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
  /** Fills each cell that has a tone with the color of the tone, in place of a tag in the cell. */
  @Prop({ reflect: true }) fillCells = false;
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

  /** The rows that start a sheet of the document canvas around this table, or undefined outside a canvas. */
  @State() _breaks: readonly SheetBreak[] | undefined = undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    setSplitter(this.host, {
      pieces: () => this.pieces(),
      breakBefore: (breaks) => {
        if (JSON.stringify(breaks) !== JSON.stringify(this._breaks)) {
          this._breaks = breaks;
        }
      },
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._breaks = undefined;
  }

  // The rows, with what stands above the first and below the last. The space and the header rows that the table itself adds between sheets are left out.
  private pieces(): Pieces {
    const root = this.host.shadowRoot;
    const rows = Array.from(root?.querySelectorAll('[part="row"]') ?? [], (row) => row.getBoundingClientRect());
    const header = root?.querySelector('[data-repeated]') ?? root?.querySelector('[part="head"]');
    const box = this.host.getBoundingClientRect();
    return {
      lead: (rows[0]?.top ?? box.top) - box.top,
      repeated: header?.getBoundingClientRect().height ?? 0,
      list: rows.map(({ top, height }, index) => ({ height: index === rows.length - 1 ? box.bottom - top : height, before: 0 })),
    };
  }

  componentWillRender(): void {
    applyDefaults<CfTable>(this, DEFAULTS);
  }

  private tableClasses(): Record<string, boolean> {
    return {
      'cf-table': true,
      'cf-table--striped': this.striped,
      'cf-table--compact': this.compact,
      'cf-table--stacked': this.stacked,
      'cf-table--filled': this.fillCells,
      'cf-table--on-sheets': this._breaks !== undefined,
    };
  }

  private captionClasses(): Record<string, boolean> {
    return { 'cf-table-caption': true, 'cf-table__caption': true, 'cf-table-caption--end': this.captionEnd };
  }

  // The skeleton keeps the frame of the loaded table: its caption, its header row, and the padding and borders of its rows, with a shape in each cell.
  override renderSkeleton(rows: number): VNode {
    const columns: readonly TableColumn[] = skeletonColumns(this.columns);
    return (
      <div part="skeleton" class="cf-table__wrapper" aria-hidden="true" inert>
        <table class={this.tableClasses()}>
          {this.caption ? (
            <caption class={this.captionClasses()}>
              <span class="cf-table-caption__title">{this.caption}</span>
              {this.captionNote ? <span class="cf-table-caption__note">{this.captionNote}</span> : null}
            </caption>
          ) : null}
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              {columns.map((column) => (
                <th scope="col" class={{ 'cf-table__header-cell': true, 'cf-numeric-cell': Boolean(column.numeric) }}>
                  {skeletonLabel(column)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody class="cf-table__body">
            {Array.from({ length: rows }, () => (
              <tr class="cf-table__row" data-skeleton-row>
                {columns.map((column, index) =>
                  index === 0 ? (
                    <th scope="row" class="cf-table__cell cf-table__cell--row-header" data-label={column.label}>
                      {lineShape()}
                    </th>
                  ) : (
                    <td class={{ 'cf-table__cell': true, 'cf-numeric-cell': Boolean(column.numeric) }} data-label={column.label}>
                      {lineShape()}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  private renderCaption(): VNode | null {
    if (!this.caption) {
      return null;
    }
    return (
      <caption part="caption" class={this.captionClasses()}>
        <span part="caption-title" class="cf-table-caption__title">
          {this.caption}
        </span>
        {this.captionNote ? (
          <span part="caption-note" class="cf-table-caption__note">
            {this.captionNote}
          </span>
        ) : null}
      </caption>
    );
  }

  // The end of a sheet and the start of the next: the empty rest, the margins, and the header row again. A screen reader has read that row already, so
  // the group is hidden from it.
  private renderBreak(rest: number): VNode {
    const space = (height: string, name: string): VNode => (
      <tr class={`cf-table__space ${name}`}>
        <td colSpan={this.columns.length} style={{ blockSize: height }}></td>
      </tr>
    );
    return (
      <tbody aria-hidden="true">
        {space(restHeight(rest), 'cf-table__space--rest')}
        {space('var(--_between-sheets)', 'cf-table__space--between')}
        <tr class="cf-table__row cf-table__row--starts-sheet" data-repeated>
          {this.columns.map((column) => (
            <td class={{ 'cf-table__header-cell': true, 'cf-numeric-cell': Boolean(column.numeric) }}>{column.label}</td>
          ))}
        </tr>
      </tbody>
    );
  }

  // The rows of the data in one group, or in one for each sheet of paper with a break before each group after the first.
  private renderGroups(): (VNode | null)[] {
    const breaks = this._breaks ?? [];
    const starts: readonly Partial<SheetBreak>[] = [{}, ...breaks];
    return starts.flatMap(({ piece = 0, rest }, index) => {
      const end = breaks[index]?.piece ?? this.rows.length;
      const rows = this.rows
        .slice(piece, end)
        .map((row, at) => this.renderRow(row, { even: (piece + at) % 2 === 1, endsSheet: end < this.rows.length && piece + at === end - 1 }));
      return [
        rest === undefined ? null : this.renderBreak(rest),
        <tbody part="body" class="cf-table__body" role="rowgroup">
          {rows}
        </tbody>,
      ];
    });
  }

  private renderRow(row: TableCell[], { even, endsSheet }: { even: boolean; endsSheet: boolean }): VNode {
    return (
      <tr part="row" class={{ 'cf-table__row': true, 'cf-table__row--even': even, 'cf-table__row--ends-sheet': endsSheet }} role="row">
        {this.columns.map((column, index) =>
          index === 0 ? (
            <th part="cell" scope="row" class="cf-table__cell cf-table__cell--row-header" data-label={column.label} role="rowheader">
              {cellContent(row[index])}
            </th>
          ) : (
            <td
              part="cell"
              class={{ 'cf-table__cell': true, 'cf-numeric-cell': Boolean(column.numeric) }}
              data-label={column.label}
              data-fill={fillOf(row[index], this.fillCells)}
              role="cell"
            >
              {dataCell(row[index], this.fillCells)}
            </td>
          ),
        )}
      </tr>
    );
  }

  private renderTotals(): VNode {
    const classes = { 'cf-table-totals-row': true, 'cf-table-totals-row--subtotal': this.subtotal, 'cf-table-totals-row--compact': this.compact };
    return (
      <tfoot part="foot" class="cf-table__foot" role="rowgroup">
        <tr part="totals" class={classes} role="row">
          <th scope="row" class="cf-table-totals-row__label" role="rowheader">
            {this.totalsLabel}
          </th>
          {this.columns.slice(1).map((column, index) => (
            <td class={column.numeric ? 'cf-table-totals-row__value' : 'cf-table-totals-row__cell'} data-label={column.label} role="cell">
              {cellContent(this.totals[index])}
            </td>
          ))}
        </tr>
      </tfoot>
    );
  }

  override renderLoaded(): VNode {
    // A table in a narrow container takes the stacked form, which drops its table semantics in some browsers, so every table restates the roles on every element.
    const hasTotals = Boolean(this.totalsLabel) || this.totals.length > 0;
    return (
      <div
        part="wrapper"
        class={{ 'cf-table__wrapper': true, 'cf-table__wrapper--on-sheets': this._breaks !== undefined }}
        tabindex={0}
        role="region"
        aria-label={this.label || textOf(this.host, this.caption ? 'captionScrollable' : 'tableScrollable', { caption: this.caption })}
      >
        <table
          part="table"
          class={this.tableClasses()}
          style={this.fillCells ? { '--_states': String(Math.max(1, this.columns.length - 1)) } : {}}
          role="table"
        >
          {this.renderCaption()}
          <thead part="head" class="cf-table__head" role="rowgroup">
            <tr class="cf-table__row" role="row">
              {this.columns.map((column) => (
                <th
                  part="header-cell"
                  scope="col"
                  class={{ 'cf-table__header-cell': true, 'cf-numeric-cell': Boolean(column.numeric) }}
                  role="columnheader"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          {this.renderGroups()}
          {hasTotals ? this.renderTotals() : null}
        </table>
      </div>
    );
  }
}
