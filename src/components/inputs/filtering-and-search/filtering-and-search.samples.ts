import type { Sample } from '../../../../spec-support/sample.ts';

const FILTERS = '<select slot="filters" class="bx-select" aria-label="Status"><option>All statuses</option><option>Open</option><option>Closed</option></select>';
const RESULTS = '<p>Showing 12 requests.</p>';

export const samples: readonly Sample[] = [
  { name: 'Search and one filter', tag: 'bx-filtering-and-search', settings: { searchLabel: 'Search requests', searchPlaceholder: 'Request number or name', countText: '12 requests' }, html: FILTERS + RESULTS },
  { name: 'With applied filters', tag: 'bx-filtering-and-search', settings: { q: 'storefront', searchLabel: 'Search requests', countText: '4 requests', applied: [{ key: 'status', label: 'Status: Open' }, { key: 'team', label: 'Team: Records team' }] }, html: FILTERS + '<p>Showing 4 requests.</p>' },
  { name: 'Filter panel open', tag: 'bx-filtering-and-search', settings: { open: true, doneLabel: 'Show results', searchLabel: 'Search requests', countText: '12 requests' }, html: FILTERS + RESULTS },
];
