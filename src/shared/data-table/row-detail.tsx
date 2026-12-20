// The detail of a row of the data table: the column of buttons that open a row, and the row of detail under an open one.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { DataRow } from './data-table.types';
import { textOf } from '../language/language';

/** What the button of one row needs: the row, the name a screen reader says, whether it is open, and what a press does. */
interface RowToggle {
  readonly host: Element;
  readonly id: DataRow['id'];
  readonly name: string;
  readonly open: boolean;
  readonly onToggle: () => void;
}

/** The id of the element that holds the detail of a row. */
const detailId = (id: DataRow['id']): string => `detail-${id}`;

/** The header of the column of buttons. Only a screen reader gets its text. */
export const toggleHead = (host: Element): VNode => (
  <th scope="col" class="cf-table__header-cell cf-data-table__toggle-head">
    <span class="cf-visually-hidden-text">{textOf(host, 'details')}</span>
  </th>
);

/** The cell with the button that opens and closes the detail of a row. */
export const toggleCell = ({ host, id, name, open, onToggle }: RowToggle): VNode => (
  <td class="cf-table__cell cf-data-table__cell cf-data-table__toggle-cell">
    <button
      type="button"
      part="row-toggle"
      class="cf-data-table__toggle"
      aria-label={textOf(host, 'detailsOf', { name })}
      aria-expanded={open ? 'true' : 'false'}
      aria-controls={open ? detailId(id) : undefined}
      onClick={onToggle}
    >
      <Icon name="chevron-right" class={open ? 'cf-data-table__toggle-icon cf-data-table__toggle-icon--open' : 'cf-data-table__toggle-icon'} />
    </button>
  </td>
);

/** The row under an open row. It is as wide as the table and shows what the page put in the slot of that row. */
export const detailRow = (id: DataRow['id'], span: number): VNode => (
  <tr key={detailId(id)} id={detailId(id)} part="detail-row" class="cf-table__row cf-data-table__detail-row">
    <td colSpan={span} part="detail" class="cf-table__cell cf-data-table__detail">
      <div class="cf-data-table__detail-content">
        <slot name={detailId(id)}></slot>
      </div>
    </td>
  </tr>
);
