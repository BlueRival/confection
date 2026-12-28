import { afterEach, describe, expect, it, vi } from 'vitest';
import { mount, rendered } from '../../../../spec-support/mount.ts';
import type { SettingValue } from '../../../../spec-support/sample.ts';
import './data-table.tsx';
import { checkContract } from '../../../../spec-support/contract.ts';
import { mountElement } from '../../../../spec-support/mount-sample.ts';
import { mockResizes } from '../../../../spec-support/observers.ts';
import { allInside, click, heard, inside, send, textsOf } from '../../../../spec-support/user.ts';
import { present } from '../../../../spec-support/present.ts';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import { samples } from './data-table.samples.ts';

const COLUMNS = [
  { key: 'name', label: 'Name', sortable: true, width: '12rem' },
  { key: 'size', label: 'Size', sortable: true, numeric: true },
  { key: 'kind', label: 'Kind', render: (value: SettingValue) => `<${typeof value === 'string' ? value : ''}>` },
];
const ROWS = [
  { id: 'r1', name: 'beta', size: 10, kind: 'x' },
  { id: 'r2', name: 'Alpha', size: 9, kind: 'y' },
  { id: 'r3', name: 'gamma', kind: 'z' },
  { id: 'r4', name: 'delta', size: 100, kind: 'x' },
];

interface TableHost extends HTMLElement {
  selectedIds: string[];
  rows: typeof ROWS;
  sortDirection: string;
  sortKey: string;
  clearSelection: () => Promise<void>;
}

// The table of four rows, the names it shows in order, and the live text that a screen reader hears.
async function table(settings: Record<string, SettingValue> = {}): Promise<{ host: TableHost; names: () => string[]; live: () => string }> {
  const host = await mountElement<TableHost>('cf-data-table', { columns: COLUMNS, rows: ROWS, caption: 'Files', ...settings });
  return { host, names: () => textsOf(host, 'tbody th[scope="row"]'), live: () => textsOf(host, '[role="status"]')[0] ?? '' };
}
const header = (host: HTMLElement, label: string): HTMLElement =>
  present(allInside(host, 'thead th').find((one) => (one.textContent ?? '').includes(label)));

const cells = (one: HTMLElement, query: string): number => inside(one, query).children.length;

describe('data-table', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders cf-data-table with its defaults', async () => {
    const host = await mount('<cf-data-table></cf-data-table>');
    expect(host.classList.contains('hydrated')).toBe(true);
  });

  it('sorts by a column with its button through ascending, descending, and none, and says what it did once for each press', async () => {
    const { host, names, live } = await table();
    const sorts = heard(host, 'cf-sort');
    const press = (label: string): Promise<MouseEvent> => click(inside(header(host, label), 'button'));
    const steps: SettingValue[] = [];
    for (let i = 0; i < 3; i += 1) {
      await press('Name');
      steps.push([names(), header(host, 'Name').getAttribute('aria-sort'), live()]);
    }
    expect(steps).toEqual([
      [['Alpha', 'beta', 'delta', 'gamma'], 'ascending', 'Sorted by Name, ascending'],
      [['gamma', 'delta', 'beta', 'Alpha'], 'descending', 'Sorted by Name, descending'],
      [['beta', 'Alpha', 'gamma', 'delta'], 'none', 'Sort removed from Name'],
    ]);
    expect(sorts).toEqual([
      { key: 'name', direction: 'ascending' },
      { key: 'name', direction: 'descending' },
      { key: 'name', direction: 'none' },
    ]);
    expect(header(host, 'Kind').hasAttribute('aria-sort')).toBe(false);
  });

  it('sorts numbers as numbers, puts rows with no value last in both directions, and starts again when another column is pressed', async () => {
    const { host, names } = await table();
    await click(inside(header(host, 'Size'), 'button'));
    expect(names()).toEqual(['Alpha', 'beta', 'delta', 'gamma']);
    await click(inside(header(host, 'Size'), 'button'));
    expect(names()).toEqual(['delta', 'beta', 'Alpha', 'gamma']);
    await click(inside(header(host, 'Name'), 'button'));
    expect([host.sortKey, host.sortDirection, header(host, 'Size').getAttribute('aria-sort')]).toEqual(['name', 'ascending', 'none']);
  });

  it('only tells the page the sort when the table is server side, and keeps the rows as they are', async () => {
    const { host, names } = await table({ serverSide: true });
    const sorts = heard(host, 'cf-sort');
    await click(inside(header(host, 'Name'), 'button'));
    expect(sorts).toEqual([{ key: 'name', direction: 'ascending' }]);
    expect([names(), host.getAttribute('sort-direction')]).toEqual([['beta', 'Alpha', 'gamma', 'delta'], 'ascending']);
  });

  it('selects rows and all rows with the checkboxes, tells the page each time, and shows the state of the all checkbox', async () => {
    const { host, live } = await table({ selectable: true });
    const changes = heard(host, 'cf-selection-change');
    const all = (): HTMLInputElement => inside<HTMLInputElement>(host, '.cf-data-table__select-head input');
    const boxes = (): HTMLInputElement[] => allInside(host, 'tbody input[type="checkbox"]') as HTMLInputElement[];
    expect(all().disabled).toBe(false);
    await click(present(boxes()[1]));
    expect([host.selectedIds, live(), all().indeterminate, all().checked]).toEqual([['r2'], '1 selected', true, false]);
    expect(present(boxes()[1]).getAttribute('aria-label')).toBe('Select Alpha');
    await click(all());
    expect([host.selectedIds, live(), all().indeterminate, all().checked]).toEqual([['r1', 'r2', 'r3', 'r4'], 'All 4 rows selected', false, true]);
    await click(present(boxes()[0]));
    await click(present(boxes()[1]));
    expect(host.selectedIds).toEqual(['r3', 'r4']);
    await click(all());
    await click(all());
    expect([host.selectedIds, live()]).toEqual([[], 'Selection cleared']);
    expect(changes).toEqual([
      { ids: ['r2'] },
      { ids: ['r1', 'r2', 'r3', 'r4'] },
      { ids: ['r2', 'r3', 'r4'] },
      { ids: ['r3', 'r4'] },
      { ids: ['r1', 'r2', 'r3', 'r4'] },
      { ids: [] },
    ]);
  });

  it('selects only the rows that its filters show with the checkbox for all, and keeps a selected row that they hide', async () => {
    const { host, names, live } = await table({ selectable: true, selectedIds: ['r1'], filters: [{ search: true, values: ['a', 'l'] }] });
    const all = inside(host, 'thead input');
    expect(names()).toEqual(['Alpha', 'delta']);
    await click(all);
    expect([host.selectedIds, live()]).toEqual([['r1', 'r2', 'r4'], 'All 2 rows selected']);
    await click(all);
    expect(host.selectedIds).toEqual(['r1']);
    const served = await table({ serverSide: true, filters: [{ search: true, values: ['none'] }] });
    expect(served.names()).toHaveLength(4);
  });

  it('shows the bar of actions while rows are selected, and clears the selection from its button and from the method, with the focus on the all checkbox', async () => {
    const { host } = await table({ selectable: true, selectedIds: ['r1', 'r2'] });
    const changes = heard(host, 'cf-selection-change');
    expect(textsOf(host, '[part="bulk-bar"] .cf-data-table__bulk-count')).toEqual(['2 selected']);
    await click(inside(host, '.cf-data-table__bulk-clear'));
    expect([host.selectedIds, host.shadowRoot?.querySelector('[part="bulk-bar"]'), changes]).toEqual([[], null, [{ ids: [] }]]);
    expect(host.shadowRoot?.activeElement).toBe(inside(host, '.cf-data-table__select-head input'));
    host.selectedIds = ['r3'];
    await send(host, new Event('x'));
    await host.clearSelection();
    expect([host.selectedIds, changes.length, host.shadowRoot?.activeElement]).toEqual([[], 2, inside(host, '.cf-data-table__select-head input')]);
  });

  it('keeps the table and the checkbox that was pressed in the page when the bar of actions comes and goes', async () => {
    const { host } = await table({ selectable: true });
    const [scroller, box] = [inside(host, '[role="region"]'), inside(host, 'tbody input[type="checkbox"]')];
    await click(box);
    expect(inside(host, '[part="bulk-bar"]')).toBeTruthy();
    expect([scroller.isConnected, box.isConnected]).toEqual([true, true]);
    await click(inside(host, '.cf-data-table__bulk-clear'));
    expect([scroller.isConnected, box.isConnected]).toEqual([true, true]);
  });

  it('drops a selected row that leaves the rows, and tells the page once', async () => {
    const { host } = await table({ selectable: true, selectedIds: ['r1', 'r4'] });
    const changes = heard(host, 'cf-selection-change');
    host.rows = ROWS.filter((row) => row.id !== 'r4');
    await send(host, new Event('x'));
    expect([host.selectedIds, changes]).toEqual([['r1'], [{ ids: ['r1'] }]]);
    host.rows = [...host.rows];
    await send(host, new Event('x'));
    expect(changes).toHaveLength(1);
  });

  it('draws the markup of a column, the empty message, and the busy state', async () => {
    const node = document.createElement('b');
    node.textContent = 'node';
    const { host } = await table({ columns: [COLUMNS[0], { key: 'kind', label: 'Kind', render: () => node }], rows: [ROWS[0]] });
    expect(inside(host, 'tbody td b')).toBe(node);
    const none = await table({ rows: [], selectable: true, emptyMessage: 'Nothing here.' });
    expect(textsOf(none.host, '[part="empty"]')).toEqual(['Nothing here.']);
    expect(inside(none.host, '[part="empty"]').getAttribute('colspan')).toBe('4');
    expect(inside<HTMLInputElement>(none.host, '.cf-data-table__select-head input').disabled).toBe(true);
    const busy = await table({ loading: true, selectable: true });
    expect([inside(busy.host, 'table').getAttribute('aria-busy'), busy.live(), allInside(busy.host, 'tbody tr[data-skeleton-row]').length]).toEqual([
      'true',
      'Loading',
      5,
    ]);
  });

  it('draws the text of a column that has a render function, names the table, and sets the width of a column', async () => {
    const { host } = await table();
    expect(textsOf(host, 'tbody tr:first-child td:last-child')).toEqual(['<x>']);
    expect(inside(host, '[role="region"]').getAttribute('aria-labelledby')).toBe(inside(host, 'caption').id);
    expect(inside(host, 'col[data-key="name"]').style.inlineSize).toBe('12rem');
    const bare = await table({ caption: '' });
    expect(inside(bare.host, '[role="region"]').getAttribute('aria-label')).toBe('Data table');
  });

  it('opens the detail of a row under it and closes it again, says so to a screen reader, and tells the page', async () => {
    const { host } = await table({ expandable: true, selectable: true });
    host.insertAdjacentHTML('beforeend', '<p slot="detail-r2">More</p>');
    const toggles = heard(host, 'cf-row-toggle');
    const button = (): HTMLElement => present(allInside(host, 'tbody button')[1]);
    expect([button().getAttribute('aria-label'), button().getAttribute('aria-expanded'), button().hasAttribute('aria-controls')]).toEqual([
      'Details of Alpha',
      'false',
      false,
    ]);
    await click(button());
    const detail = inside(host, '[part="detail-row"]');
    expect([button().getAttribute('aria-expanded'), button().getAttribute('aria-controls')]).toEqual(['true', detail.id]);
    expect(detail.previousElementSibling).toBe(button().closest('tr'));
    expect([inside(detail, 'td').getAttribute('colspan'), inside(detail, 'slot').getAttribute('name')]).toEqual(['5', 'detail-r2']);
    await click(button());
    expect([allInside(host, '[part="detail-row"]').length, button().getAttribute('aria-expanded')]).toEqual([0, 'false']);
    expect(toggles).toEqual([
      { id: 'r2', open: true },
      { id: 'r2', open: false },
    ]);
  });

  it('keeps the detail with its row when the table is sorted, and draws as many cells in every row', async () => {
    const { host } = await table({ expandable: true, openIds: ['r1', 'r3'], sortKey: 'name', sortDirection: 'descending' });
    const rows = allInside(host, 'tbody tr').map((row) => row.id || (row.querySelector('th')?.textContent ?? ''));
    expect(rows).toEqual(['gamma', 'detail-r3', 'delta', 'beta', 'detail-r1', 'Alpha']);
    const busy = await table({ expandable: true, loading: true });
    expect([cells(host, 'colgroup'), cells(host, 'thead tr'), cells(host, 'tbody tr'), cells(busy.host, 'tbody tr')]).toEqual([4, 4, 4, 4]);
  });

  it('shows at each end that there are more columns out of sight, as the table is resized and scrolled', async () => {
    const resized = mockResizes();
    const { host } = await table();
    const scroller = inside(host, '.cf-data-table__scroller');
    const more = (): string[] => [...inside(host, '.cf-data-table__frame').classList].filter((name) => name.includes('more'));
    const size = { scrollWidth: 300, clientWidth: 300, scrollLeft: 0 };
    for (const name of ['scrollWidth', 'clientWidth', 'scrollLeft'] as const) {
      Object.defineProperty(scroller, name, { get: () => size[name] });
    }
    await resized();
    expect(more()).toEqual([]);
    size.clientWidth = 200;
    await resized();
    expect(more()).toEqual(['cf-data-table__frame--more-end']);
    size.scrollLeft = 100;
    await send(scroller, new Event('scroll'));
    expect(more()).toEqual(['cf-data-table__frame--more-start']);
  });

  it('gives the toolbar and the footer room only while the page has put something in them', async () => {
    const { host } = await table();
    const empty = (): boolean[] =>
      ['toolbar', 'footer'].map((part) => inside(host, `.cf-data-table__${part}`).classList.contains(`cf-data-table__${part}--empty`));
    expect(empty()).toEqual([true, true]);
    for (const name of ['toolbar', 'footer']) {
      host.insertAdjacentHTML('beforeend', `<p slot="${name}">Text</p>`);
      await send(inside(host, `slot[name="${name}"]`), new Event('slotchange'));
    }
    expect(empty()).toEqual([false, false]);
    host.replaceChildren();
    for (const name of ['toolbar', 'footer']) {
      await send(inside(host, `slot[name="${name}"]`), new Event('slotchange'));
    }
    expect(empty()).toEqual([true, true]);
  });

  it('draws three columns of shapes as its skeleton when the page has given no columns yet', async () => {
    const { host } = await table({ columns: [], rows: [] });
    host.setAttribute('skeleton', 'on');
    await rendered();
    await rendered();
    expect(allInside(host, '[part="skeleton"] thead th .cf-skeleton-shape')).toHaveLength(3);
  });
});

const summary = async (settings: Record<string, SettingValue>): Promise<string[]> => textsOf((await table(settings)).host, '[part="summary"]');

describe('the line that counts the selected rows', () => {
  it('shows with a word for the rows, and only in a table that selects', async () => {
    expect([
      await summary({ selectable: true, itemName: 'files', selectedIds: ['r1', 'r3'] }),
      await summary({ selectable: true }),
      await summary({ itemName: 'files' }),
    ]).toEqual([['2 of 4 files selected'], [], []]);
  });

  it('follows the selection, in the language of the page', async () => {
    defineLanguage('es', spanish);
    const { host } = await table({ selectable: true, itemName: 'archivos', lang: 'es' });
    await click(inside(host, 'tbody input[type="checkbox"]'));
    expect(textsOf(host, '[part="summary"]')).toEqual(['Selección: 1 de 4 archivos']);
  });
});

checkContract(import.meta.dirname, samples, {
  slots: ['detail-<id>'],
  classes: [
    'cf-data-table__cell--end',
    'cf-data-table__frame--more-end',
    'cf-data-table__frame--more-start',
    'cf-data-table__skeleton',
    'cf-data-table__skeleton--box',
  ],
});
