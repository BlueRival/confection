// Implements components/selectable-table/spec.md, spec version 0.1.0. A thin wrapper: it extends the data table base, turns
// row selection on, and adds a summary line. It adds no selection logic.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { BxDataTableBase } from '../../../shared/data-table/data-table-base';

/**
 * A data table with a checkbox on each row and a summary of how many rows are selected. It is a `bx-data-table` with row
 * selection already on, and has all of its properties, slots, events, and parts.
 *
 * @slot toolbar - Search and filters above the table.
 * @slot bulk-actions - Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.
 * @slot footer - Content below the table, such as `bx-pagination`.
 * @slot detail-<id> - With `expandable`, the detail of the row with that id. It shows under the row while the row is open.
 * @fires bx-selection-change - The selection changed. `detail.ids` lists the selected row ids.
 * @fires bx-row-toggle - The user opened or closed the detail of a row. `detail.id` is the row id and `detail.open` says whether it is open now.
 * @fires bx-sort - The user changed the sort. `detail.key` and `detail.direction`.
 * @part summary - The text "2 of 12 projects selected" below the table.
 * @part base - The outer block of the data table.
 * @part row - A body row.
 * @part row-toggle - The button that opens and closes the detail of a row.
 * @part detail-row - The row under an open row.
 * @part detail - The cell that holds the detail.
 * @part checkbox - A selection checkbox.
 * @part bulk-bar - The bar shown while rows are selected.
 * @part caption - The table caption.
 * @part cell - A body cell.
 * @part footer - The footer area.
 * @part frame - The bordered frame around the table.
 * @part head - The header row group.
 * @part header-cell - A column header cell.
 * @part icon - Each icon it shows.
 * @part scroller - The focusable region that scrolls sideways. Set `max-block-size` on it for a sticky header.
 * @part sort-button - The button inside a sortable header cell.
 * @part table - The native table.
 * @part toolbar - The toolbar area.
 */
@Component({
  tag: 'bx-selectable-table',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../table/table.css', '../numeric-cell/numeric-cell.css', '../../status/status-pill/status-pill.css',
    '../../status/badge/badge.css', '../../actions/button/button.css', '../../inputs/checkbox/checkbox.css', '../data-table/data-table.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', '../data-table/data-table.host.css',
    'selectable-table.css', 'selectable-table.host.css',
  ],
  shadow: true,
})
export class BxSelectableTable extends BxDataTableBase {
  @Element() host!: HTMLElement;

  /** Adds a checkbox to each row, a checkbox for all rows, and the bar of actions. On by default for this table. */
  @Prop({ reflect: true }) override selectable = true;
  /** The word for the rows in the summary, such as "projects". */
  @Prop() itemName = 'rows';

  override renderLoaded(): VNode {
    return (
      <div class="bx-selectable-table">
        {super.renderLoaded()}
        <p part="summary" class="bx-selectable-table__summary">{this.selectedIds.length} of {this.rows.length} {this.itemName} selected</p>
      </div>
    );
  }
}
