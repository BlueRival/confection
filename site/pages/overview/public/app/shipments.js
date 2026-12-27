// The list of shipments: search, filters, sorting, pages, a selection with actions, the details of one shipment, and a form for a new one.
import { TODAY, TONES, count, shipments, shortDate } from './data.js';
import { cluster, el, facts, pill, stack } from './dom.js';
import { say } from './shell.js';

const PAGE = 8;
const rows = [...shipments];
const optionsOf = (key) =>
  [...new Set(shipments.map((row) => row[key]))].toSorted((a, b) => a.localeCompare(b)).map((value) => ({ value, label: value }));

const steps = ({ hub, status, due, to }) => [
  [
    'Delivered',
    status === 'Delivered' ? 'success' : 'upcoming',
    status === 'Delivered' ? `Left at the front door in ${to}.` : `Planned for ${shortDate(due)}.`,
  ],
  [
    'On the road',
    status === 'Delayed' || status === 'Exception' ? 'warning' : 'success',
    status === 'Exception' ? 'The address is not complete. Someone has to call the customer.' : `Left the ${hub} hub.`,
  ],
  ['Sorted', 'success', `Scanned at the ${hub} hub.`],
  ['Picked up', 'success', 'Collected from the sender.'],
];

/** Opens the details of a shipment at the side of the screen. */
function openDetails(row) {
  const drawer = el(
    'cf-drawer',
    { heading: `Shipment ${row.id}`, size: 'md', on: { 'cf-close': () => drawer.remove() } },
    stack(
      facts([
        ['Status', pill(row.status, TONES[row.status])],
        ['Customer', row.customer],
        ['From', `${row.hub} hub`],
        ['To', row.to],
        ['Service', row.service],
        ['Weight', `${row.weight.toFixed(1)} lb`],
        ['Value', `$${count(row.value)}`],
      ]),
      el('cf-timeline', { headingLevel: 3 }, ...steps(row).map(([heading, status, words]) => el('cf-timeline-event', { heading, status }, words))),
    ),
    el('cf-button', { slot: 'footer', variant: 'tertiary', on: { click: () => (drawer.open = false) } }, 'Close'),
    el(
      'cf-button',
      { slot: 'footer', iconStart: 'mail', on: { click: () => say(`${row.customer} gets an update on ${row.id}.`) } },
      'Tell the customer',
    ),
  );
  document.body.append(drawer);
  requestAnimationFrame(() => (drawer.open = true));
}

const columns = [
  {
    key: 'id',
    label: 'Shipment',
    sortable: true,
    render: (value, row) =>
      el(
        'cf-link',
        { href: '#shipments', on: { click: (event) => (event.preventDefault(), openDetails(rows.find(({ id }) => id === row.id))) } },
        value,
      ),
  },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'hub', label: 'Hub', sortable: true },
  { key: 'to', label: 'To', sortable: true },
  { key: 'service', label: 'Service' },
  { key: 'status', label: 'Status', sortable: true, render: (value) => pill(value, TONES[value]) },
  { key: 'due', label: 'Due', sortable: true, render: shortDate },
  { key: 'value', label: 'Value', sortable: true, numeric: true, align: 'end', render: (value) => `$${count(value)}` },
];

/** Opens the form for a new shipment. */
export function newShipment(done = () => undefined) {
  const form = el(
    'form',
    { class: 'cf-stack', noValidate: true },
    el('cf-text-input', { label: 'Customer', name: 'customer', required: true }),
    el('cf-select', { label: 'Hub', name: 'hub', options: optionsOf('hub'), value: 'Denver' }),
    el('cf-combobox', { label: 'Destination', name: 'to', options: optionsOf('to'), required: true }),
    el('cf-radio-group', {
      label: 'Service',
      name: 'service',
      value: 'Ground',
      options: ['Ground', 'Two-day', 'Overnight'].map((value) => ({ value, label: value })),
    }),
    el('cf-date-picker', { label: 'Due date', name: 'due', value: '2026-11-24', today: TODAY, min: TODAY }),
  );
  const save = () => {
    const { customer, hub, to, service, due } = Object.fromEntries(new FormData(form));
    form.querySelector('[name="customer"]').error = customer ? '' : 'Enter the customer.';
    form.querySelector('[name="to"]').error = to ? '' : 'Choose a destination.';
    if (!customer || !to) {
      return;
    }
    const row = {
      id: `P-${String(90000 + rows.length)}`,
      customer,
      hub,
      to,
      service,
      status: 'In transit',
      due: due || TODAY,
      weight: 2.4,
      value: 120,
    };
    rows.unshift(row);
    dialog.open = false;
    say(`Shipment ${row.id} is planned.`, { actionLabel: 'Open', onAction: () => openDetails(row) });
    done();
  };
  const dialog = el(
    'cf-modal-dialog',
    { heading: 'New shipment', on: { 'cf-close': () => dialog.remove() } },
    form,
    el('cf-button', { slot: 'footer', variant: 'tertiary', on: { click: () => (dialog.open = false) } }, 'Cancel'),
    el('cf-button', { slot: 'footer', on: { click: save } }, 'Plan the shipment'),
  );
  document.body.append(dialog);
  requestAnimationFrame(() => (dialog.open = true));
}

const fits = ({ words, status, hub }, row) =>
  (!words || `${row.id} ${row.customer} ${row.to}`.toLowerCase().includes(words.toLowerCase())) &&
  (!status || row.status === status) &&
  (!hub || row.hub === hub);

const inOrder =
  ({ key, direction }) =>
  (a, b) =>
    (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (direction === 'descending' ? -1 : 1);

const bulkActions = (table) =>
  cluster(
    ...[
      ['Print labels', 'printer', (many) => `${many} labels go to the printer.`],
      ['Tell the customers', 'mail', (many) => `${many} customers get an update.`],
    ].map(([label, iconStart, message]) =>
      el(
        'cf-button',
        {
          size: 'sm',
          variant: 'secondary',
          iconStart,
          on: { click: () => (say(message(String(table.selectedIds.length))), (table.selectedIds = [])) },
        },
        label,
      ),
    ),
  );

export const shipmentList = () => {
  const state = { words: '', status: '', hub: '', page: 1, key: 'id', direction: 'ascending' };
  const table = el('cf-selectable-table', {
    caption: 'Shipments',
    hideCaption: true,
    itemName: 'shipments',
    columns,
    selectable: true,
    serverSide: true,
    emptyMessage: 'No shipment fits these filters.',
  });
  const pages = el('cf-pagination', { pageSize: PAGE, noun: 'shipments', label: 'Pages of shipments' });
  const filters = el(
    'cf-filter-bar',
    { noun: 'shipments' },
    el('cf-text-input', { slot: 'search', name: 'words', type: 'search', label: 'Search', placeholder: 'Number, customer or state' }),
    el('cf-select', { name: 'status', label: 'Status', options: [{ value: '', label: 'Every status' }, ...optionsOf('status')], value: '' }),
    el('cf-select', { name: 'hub', label: 'Hub', options: [{ value: '', label: 'Every hub' }, ...optionsOf('hub')], value: '' }),
  );
  const draw = () => {
    const found = rows.filter((row) => fits(state, row)).toSorted(inOrder(state));
    const shown = found.slice((state.page - 1) * PAGE, state.page * PAGE);
    Object.assign(table, { rows: shown, sortKey: state.key, sortDirection: state.direction });
    Object.assign(pages, { totalItems: found.length, page: state.page });
    Object.assign(filters, { count: found.length, total: rows.length });
  };
  const change = (part) => (Object.assign(state, part), draw());
  // Leaving a field reports a change too. A redraw then would replace the row that the reader is about to click.
  const read = () => {
    const asked = Object.fromEntries([...filters.querySelectorAll('[name]')].map((field) => [field.name, field.value ?? '']));
    if (Object.entries(asked).some(([name, value]) => state[name] !== value)) {
      change({ ...asked, page: 1 });
    }
  };
  ['input', 'change', 'cf-filters-change'].forEach((name) => filters.addEventListener(name, () => queueMicrotask(read)));
  table.addEventListener('cf-sort', ({ detail }) =>
    change({ key: detail.key ?? detail.sortKey, direction: detail.direction ?? detail.sortDirection, page: 1 }),
  );
  table.addEventListener('cf-selection-change', ({ detail }) => (table.selectedIds = detail.ids));
  pages.addEventListener('cf-page-change', ({ detail }) => change({ page: detail.page ?? detail }));
  const bulk = bulkActions(table);
  bulk.slot = 'bulk-actions';
  table.append(bulk);
  draw();
  return [
    el(
      'cf-page-header',
      { heading: 'Shipments', lead: 'Find a shipment, see where it is, and plan a new one.' },
      el('cf-button', { slot: 'actions', iconStart: 'plus', on: { click: () => newShipment(draw) } }, 'New shipment'),
    ),
    filters,
    table,
    pages,
  ];
};
