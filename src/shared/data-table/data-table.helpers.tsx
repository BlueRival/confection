// Pieces of the data table that need no state: the checkbox, the sort of the rows, and the classes of a cell.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../icon/icon';
import type { CellRender, DataRow, DataValue, SkeletonColumn } from './data-table.types';

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const isMissing = (value: DataValue): boolean => value === null || value === undefined;

// The rows in display order. Rows that have no value for the key go last, and equal rows keep their order.
export function sortRows(rows: readonly DataRow[], key: string, direction: string): DataRow[] {
  const sign = direction === 'descending' ? -1 : 1;
  return rows
    .map((row, index) => ({ row, index }))
    .toSorted((a, b) => {
      const x = a.row[key];
      const y = b.row[key];
      if (isMissing(x) && isMissing(y)) {
        return a.index - b.index;
      }
      if (isMissing(x)) {
        return 1;
      }
      if (isMissing(y)) {
        return -1;
      }
      const order = typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y));
      return order * sign || a.index - b.index;
    })
    .map(({ row }) => row);
}

// The classes of a cell of the table, and of a cell of its skeleton.
export function cellClasses(column: SkeletonColumn, extra: Record<string, boolean> = {}): Record<string, boolean> {
  const end = Boolean(column.numeric) || column.align === 'end';
  return {
    'cf-table__cell': true,
    'cf-data-table__cell': true,
    'cf-numeric-cell': Boolean(column.numeric),
    'cf-data-table__cell--end': end && !column.numeric,
    ...extra,
  };
}

export interface CheckboxSettings {
  readonly label: string;
  readonly checked: boolean;
  readonly indeterminate?: boolean;
  readonly disabled?: boolean;
  readonly onChange: (event: Event) => void;
}

// The checkbox markup of the checkbox item, with the label supplied as an accessible name.
export function dataTableCheckbox({ label, checked, indeterminate = false, disabled = false, onChange }: CheckboxSettings): VNode {
  return (
    <span class="cf-checkbox cf-data-table__checkbox">
      <input
        type="checkbox"
        class="cf-checkbox__input"
        part="checkbox"
        aria-label={label}
        checked={checked}
        indeterminate={indeterminate}
        disabled={disabled}
        onChange={onChange}
      />
      <span class="cf-checkbox__box"></span>
      <Icon name="check" class="cf-checkbox__icon cf-checkbox__icon--check" />
      <Icon name="minus" class="cf-checkbox__icon cf-checkbox__icon--minus" />
    </span>
  );
}

// What a cell holds for the result of a column's own drawing. An element the page made is placed inside a holder that takes no room of its own,
// and is placed again whenever the cell is drawn, because the page may return a new element each time.
export function drawnCell(content: ReturnType<CellRender>): VNode | VNode[] | string {
  if (!(content instanceof Node)) {
    return content;
  }
  return <span style={{ display: 'contents' }} ref={(holder) => holder?.replaceChildren(content)}></span>;
}
