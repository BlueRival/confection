// Implements components/data-table/spec.md, spec version 0.1.0. Renders the css-elements table classes and the data-table classes inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfDataTableBase } from '../../../shared/data-table/data-table-base';
import { textOf } from '../../../shared/language/language';

/**
 * A data table shows rows of records in sortable columns, with optional row selection and bulk actions.
 *
 * `columns` is an array of `{ key, label, sortable, align: 'start' | 'end', numeric, width, render }`. `render` is an
 * optional function `(value, row) => markup` for status pills, links, and badges. `rows` is an array of
 * objects, each with a unique `id`.
 *
 * @slot toolbar - Search and filters above the table.
 * @slot bulk-actions - Buttons for actions on the selected rows. Shown in the bulk bar while rows are selected.
 * @slot footer - Content below the table, such as `cf-pagination`.
 * @slot detail-<id> - With `expandable`, the detail of the row with that id. It shows under the row while the row is open.
 * @fires cf-sort - The user changed the sort. `detail.key` is the column key and `detail.direction` is `ascending`, `descending`, or `none`. With `server-side`, the consumer replaces `rows`.
 * @fires cf-selection-change - The selection changed. `detail.ids` lists the selected row ids.
 * @fires cf-row-toggle - The user opened or closed the detail of a row. `detail.id` is the row id and `detail.open` says whether it is open now.
 * @part base - The outer block.
 * @part toolbar - The toolbar area.
 * @part bulk-bar - The bar shown while rows are selected.
 * @part frame - The bordered frame around the table.
 * @part scroller - The focusable region that scrolls sideways. Set `max-block-size` on it for a sticky header.
 * @part table - The native table.
 * @part caption - The table caption.
 * @part header-cell - A column header cell.
 * @part sort-button - The button inside a sortable header cell.
 * @part row - A body row.
 * @part row-toggle - The button that opens and closes the detail of a row.
 * @part detail-row - The row under an open row.
 * @part detail - The cell that holds the detail.
 * @part cell - A body cell.
 * @part checkbox - A selection checkbox.
 * @part empty - The empty state cell.
 * @part footer - The footer area.
 * @part head - The header row group.
 * @part icon - Each icon it shows.
 * @part summary - With `selectable` and `item-name`, the text "2 of 12 projects selected" below the table.
 */
@Component({
  tag: 'cf-data-table',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../table/table.css',
    '../../actions/button/button.css',
    '../../inputs/checkbox/checkbox.css',
    'data-table.css',
    '../../../shared/skeleton-shape.css',
    'data-table.host.css',
  ],
  shadow: true,
})
export class CfDataTable extends CfDataTableBase {
  @Element() host!: HTMLElement;

  /** The word for the rows, such as "projects". With it, a table with `selectable` says below itself how many are selected: "2 of 12 projects selected". */
  @Prop() itemName = '';

  override renderLoaded(): VNode {
    if (!(this.selectable && this.itemName)) {
      return super.renderLoaded();
    }
    return (
      <div>
        {super.renderLoaded()}
        <p part="summary" class="cf-data-table__summary">
          {textOf(this.host, 'selectedOfNoun', { count: this.selectedIds.length, total: this.rows.length, noun: this.itemName })}
        </p>
      </div>
    );
  }
}
