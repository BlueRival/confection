import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const result = (type: string, heading: string, path: string, snippet: string): string =>
  `<cf-search-result type="${type}" heading="${heading}" href="#${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}" path="${path}" snippet="${snippet}"></cf-search-result>`;
const TYPES: SampleValue = [
  { value: 'all', label: 'All types (12)' },
  { value: 'Guide', label: 'Guides (5)' },
  { value: 'Standard', label: 'Standards (4)' },
  { value: 'News', label: 'News (3)' },
];
const RESULTS = [
  result(
    'Standard',
    'Firewall rule standard',
    'Guides / Security / Network',
    'Every firewall rule has a named owner, a ticket number, and a review date.',
  ),
  result(
    'Guide',
    'Request a firewall rule change',
    'Guides / Network / Requests',
    'Submit a request with the source, the destination, the port, and the reason.',
  ),
  result(
    'Guide',
    'Troubleshoot a blocked connection',
    'Guides / Network / Troubleshooting',
    'Use the connectivity test to find the firewall rule that blocks a connection.',
  ),
  result(
    'Standard',
    'Network baseline',
    'Guides / Security / Baseline',
    'The baseline requires private addresses and logging of every allowed connection.',
  ),
  result(
    'News',
    'Default firewall logging turns on for all projects',
    'News / October 7, 2026',
    'The platform logs every allowed connection. Logs are kept for 400 days.',
  ),
];

export const samples: readonly Sample[] = [
  {
    name: 'Results with a type filter and pages',
    tag: 'cf-search-results-page',
    settings: {
      eyebrow: 'Cloud platform',
      heading: 'Search results',
      searchLabel: 'Search guides, services, and news',
      query: 'firewall',
      types: TYPES,
      countText: '12 results for "firewall"',
      start: 1,
    },
    html:
      RESULTS.join('') +
      '<cf-pagination slot="pagination" label="Search results pages" noun="results" page="1" total-items="12" page-size="5"></cf-pagination>',
  },
  {
    name: 'Filtered to guides',
    tag: 'cf-search-results-page',
    settings: {
      heading: 'Search results',
      query: 'firewall',
      type: 'Guide',
      types: TYPES,
      countText: '2 results for "firewall" in Guides',
      selectLabel: 'Show type',
      filterLabel: 'Filter results by type',
    },
    html: RESULTS.slice(1, 3).join(''),
  },
  {
    name: 'No results',
    tag: 'cf-search-results-page',
    settings: {
      heading: 'Search results',
      headingLevel: 2,
      query: 'payroll',
      countText: 'No results for "payroll"',
      noResultsHeading: 'We found nothing for "payroll"',
      noResultsText: 'Try these steps:',
    },
    html: '<cf-unordered-list slot="empty"><li>Check the spelling of each word.</li><li>Use fewer words, or a different word with the same meaning.</li></cf-unordered-list><p slot="empty">You can also <a href="#guides">browse all guides</a>.</p>',
  },
];
