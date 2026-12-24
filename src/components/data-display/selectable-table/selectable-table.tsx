// Implements components/selectable-table/spec.md, spec version 0.1.0. A thin wrapper: it extends the data table base, turns
// row selection on, and adds a summary line. It adds no selection logic.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfDataTableBase } from '../../../shared/data-table/data-table-base';
import { textOf } from '../../../shared/language/language';

/**
 * A data table with a checkbox on each row and a summary of how many rows are selected. It is a `cf-data-table` with row
 * selection already on, and has all of its properties, slots, events, and parts.
 *
 * @slot toolbar - Search and filters above the table.
 * @slot bulk-actions - Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.
 * @slot footer - Content below the table, such as `cf-pagination`.
 * @slot detail-<id> - With `expandable`, the detail of the row with that id. It shows under the row while the row is open.
 * @fires cf-selection-change - The selection changed. `detail.ids` lists the selected row ids.
 * @fires cf-row-toggle - The user opened or closed the detail of a row. `detail.id` is the row id and `detail.open` says whether it is open now.
 * @fires cf-sort - The user changed the sort. `detail.key` and `detail.direction`.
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
  tag: 'cf-selectable-table',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../table/table.css',
    '../numeric-cell/numeric-cell.css',
    '../../status/status-pill/status-pill.css',
    '../../status/badge/badge.css',
    '../../actions/button/button.css',
    '../../inputs/checkbox/checkbox.css',
    '../data-table/data-table.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    '../data-table/data-table.host.css',
    'selectable-table.css',
    'selectable-table.host.css',
  ],
  shadow: true,
})
export class CfSelectableTable extends CfDataTableBase {
  @Element() host!: HTMLElement;

  /** Adds a checkbox to each row, a checkbox for all rows, and the bar of actions. On by default for this table. */
  @Prop({ reflect: true }) override selectable = true;
  /** The word for the rows in the summary, such as "projects". Without it, the text `rows` of the language of the page: "rows" in English. */
  @Prop() itemName?: string;

  override renderLoaded(): VNode {
    return (
      <div class="cf-selectable-table">
        {super.renderLoaded()}
        <p part="summary" class="cf-selectable-table__summary">
          {textOf(this.host, 'selectedOfNoun', {
            count: this.selectedIds.length,
            total: this.rows.length,
            noun: this.itemName ?? textOf(this.host, 'rows'),
          })}
        </p>
      </div>
    );
  }
}
