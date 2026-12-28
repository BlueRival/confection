// How the filter bar filters a table of the library: the filters in the form the table takes, and what is left of its rows.
import type { DataColumn, DataRow, RowFilter } from '../../../shared/data-table/data-table.types';
import { filterRows } from '../../../shared/data-table/filter-rows';
import { elementFor } from '../../../shared/element-for';
import type { ActiveFilter } from './filter-bar.types';

interface Table extends HTMLElement {
  rows: DataRow[];
  columns: DataColumn[];
  filters: RowFilter[];
}

const isTable = (element: Element | null): element is Table => element instanceof HTMLElement && 'rows' in element && 'filters' in element;

// A field in which a person types looks for the words, and one in which a person chooses looks for the value.
const isTyped = (control: Element): boolean => control.matches('input:not([type]), input:is([type="text"], [type="search"]), cf-text-input');

// The value as text. One that is no plain value, such as a list, is known by its words.
const textOf = ({ value, words }: ActiveFilter): string => (typeof value === 'object' ? words : String(value));

/** The filters of the table: one for each field of the bar. A row can hold the value of a choice or its words, so both are looked for. */
export function rowFilters(filters: readonly ActiveFilter[]): RowFilter[] {
  const found: RowFilter[] = filters.filter(({ search }) => search).map((one) => ({ search: true, values: [textOf(one)] }));
  const chosen = filters.filter(({ search }) => !search);
  for (const key of new Set(chosen.map(({ name }) => name))) {
    const active = chosen.filter(({ name }) => name === key);
    const isSearch = active.some(({ control }) => isTyped(control));
    const values = active.flatMap((one) => (isSearch ? [textOf(one)] : [...new Set([textOf(one), one.words])]));
    found.push(isSearch ? { key, search: true, values } : { key, values });
  }
  return found;
}

/** The table that a bar filters. */
export class FilteredTable {
  // The filters that the table has now, as text, so it is only drawn again when they changed.
  private last = '[]';
  private table: Table | null = null;

  /** Gives the filters to the table that the selector names. Null when there is none. */
  filter(host: HTMLElement, selector: string | undefined, active: readonly ActiveFilter[]): Table | null {
    const found = selector ? elementFor(host, selector) : null;
    if (!isTable(found)) {
      return null;
    }
    const filters = rowFilters(active);
    const text = JSON.stringify(filters);
    if (found !== this.table || text !== this.last) {
      this.table = found;
      this.last = text;
      found.filters = filters;
    }
    return found;
  }
}

/** How many rows of the table show, and how many it has. */
export function countsOf(table: Table | null): { count?: number; total?: number } {
  if (!table) {
    return {};
  }
  const { rows, columns, filters } = table;
  const keys = (columns ?? []).map(({ key }) => key);
  return { count: filterRows(rows ?? [], keys, filters ?? []).length, total: (rows ?? []).length };
}
