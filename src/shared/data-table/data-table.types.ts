import type { VNode } from '@stencil/core';

/** The value of one field of a row. */
export type DataValue = string | number | boolean | null | undefined;

/** One row of a data table. Each row has a unique `id`. */
export interface DataRow {
  readonly id: string | number;
  readonly [key: string]: DataValue;
}

/**
 * What a column draws in place of the plain value of a cell: text, or markup such as a `cf-status`, a link, or a `cf-badge`. The markup is an element the
 * page made itself (`document.createElement`, or the root of a view of any framework), or what the `h` function of the library returns.
 */
export type CellRender = (value: DataValue, row: DataRow) => VNode | VNode[] | Node | string;

/** One column of a data table. */
export interface DataColumn {
  readonly key: string;
  readonly label: string;
  readonly sortable?: boolean;
  readonly align?: 'start' | 'end';
  readonly numeric?: boolean;
  readonly width?: string;
  readonly render?: CellRender;
}

/**
 * What a row must hold to be shown: one of the `values` in the field `key`. With `search`, the words of the values, in the field `key` or, without a
 * key, in any column.
 */
export interface RowFilter {
  readonly key?: string;
  readonly search?: boolean;
  readonly values: readonly string[];
}

/** The ids of the selected rows. */
export type SelectedIds = Array<string | number>;

/** What the skeleton needs of a column. A table that has no columns yet draws 3 columns that have only a label. */
export type SkeletonColumn = Pick<DataColumn, 'label' | 'numeric' | 'align'>;

/** The order in which the rows are sorted. */
export type SortDirection = 'ascending' | 'descending' | 'none';
