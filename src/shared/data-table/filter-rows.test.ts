import { describe, expect, it } from 'vitest';
import type { RowFilter } from './data-table.types.ts';
import { filterRows } from './filter-rows.ts';

const ROWS = [
  { id: 1, project: 'Storefront-Prod', team: 'Records team', cost: 48200, secret: 'storefront' },
  { id: 2, project: 'storefront-test', team: 'Records team', cost: 6120 },
  { id: 3, project: 'orders-prod', team: 'Billing team', cost: 27980, secret: 'storefront' },
  { id: 4, project: 'pipeline', team: null, cost: 0 },
];

describe('the rows of a table that pass its filters', () => {
  it.each<[string, readonly RowFilter[], readonly number[]]>([
    ['all without a filter', [], [1, 2, 3, 4]],
    ['a word in any column that shows, in capitals or not', [{ search: true, values: ['STOREFRONT'] }], [1, 2]],
    ['every word, in any order and in different columns', [{ search: true, values: ['records  prod'] }], [1]],
    ['a word in one field', [{ key: 'team', search: true, values: ['bill'] }], [3]],
    ['one value', [{ key: 'team', values: ['Records team'] }], [1, 2]],
    ['any of several values', [{ key: 'team', values: ['Billing team', 'Records team'] }], [1, 2, 3]],
    ['a number', [{ key: 'cost', values: ['0'] }], [4]],
    ['a part of a value is not the value', [{ key: 'team', values: ['Records'] }], []],
    [
      'two filters together',
      [
        { key: 'team', values: ['Records team'] },
        { search: true, values: ['test'] },
      ],
      [2],
    ],
    ['a field that no row has is left to the page', [{ key: 'period', values: ['2026'] }], [1, 2, 3, 4]],
  ])('%s', (_, filters, ids) => {
    expect(filterRows(ROWS, ['project', 'team', 'cost'], filters).map(({ id }) => id)).toEqual(ids);
  });
});
