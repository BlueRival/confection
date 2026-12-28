// Which rows of a table pass its filters. A filter bar gives the filters, and both use this, so the number in the bar and the rows in the table agree.
import type { DataRow, RowFilter } from './data-table.types';

const words = (text: string): string[] => text.toLocaleLowerCase().split(/\s+/).filter(Boolean);
const textIn = (row: DataRow, keys: readonly string[]): string => keys.map((key) => String(row[key] ?? '').toLocaleLowerCase()).join(' ');

// Every word has to be in the row, in any order, so "prod storefront" finds "storefront-prod".
const holdsWords = (row: DataRow, keys: readonly string[], texts: readonly string[]): boolean => {
  const held = textIn(row, keys);
  return texts.flatMap(words).every((word) => held.includes(word));
};

function passes(row: DataRow, { key, search, values }: RowFilter, columns: readonly string[]): boolean {
  if (search) {
    return holdsWords(row, key ? [key] : columns, values);
  }
  return key !== undefined && values.includes(String(row[key] ?? ''));
}

/** The rows that pass every filter. A filter for a field that no row has is left out, because the page then filters by it itself. */
export function filterRows(rows: readonly DataRow[], columns: readonly string[], filters: readonly RowFilter[]): DataRow[] {
  const used = filters.filter(({ key }) => key === undefined || rows.some((row) => key in row));
  return rows.filter((row) => used.every((filter) => passes(row, filter, columns)));
}
