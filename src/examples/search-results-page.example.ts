import type { Example } from '../../spec-support/sample.ts';

const TYPES = [
  { value: 'all', label: 'All types (12)' },
  { value: 'Guide', label: 'Guides (5)' },
  { value: 'Standard', label: 'Standards (4)' },
  { value: 'News', label: 'News (3)' },
];
const result = (type: string, heading: string, path: string, snippet: string): string => `<li class="cf-stack cf-stack--tight">
        <div><cf-tag label="${type}"></cf-tag></div>
        <h2 class="cf-heading cf-heading--title-md"><a class="cf-link" href="#result">${heading}</a></h2>
        <p class="cf-caption-text">${path}</p>
        <p class="cf-body-text">${snippet}</p>
      </li>`;
const STANDARD = result(
  'Standard',
  '<mark>Firewall</mark> rule standard',
  'Guides / Security / Network',
  'Every <mark>firewall</mark> rule has a named owner, a ticket number, and a review date.',
);
const CHANGE = result(
  'Guide',
  'Request a <mark>firewall</mark> rule change',
  'Guides / Network / Requests',
  'Submit a request with the source, the destination, the port, and the reason.',
);
const TROUBLESHOOT = result(
  'Guide',
  'Troubleshoot a blocked connection',
  'Guides / Network / Troubleshooting',
  'Use the connectivity test to find the <mark>firewall</mark> rule that blocks a connection.',
);
const NEWS = result(
  'News',
  'Default <mark>firewall</mark> logging turns on for all projects',
  'News / October 7, 2026',
  'The platform logs every allowed connection. Logs are kept for 400 days.',
);
const search = (query: string): string => `<header class="cf-stack">
    <h1 class="cf-page-title">Search results</h1>
    <form role="search" class="cf-cluster cf-cluster--bottom">
      <cf-text-input name="q" type="search" label="Search guides, services, and news" value="${query}"></cf-text-input>
      <cf-button type="submit" icon-start="search">Search</cf-button>
    </form>
  </header>`;
const list = (count: string, results: string, pages = ''): string => `<div class="cf-stack">
      <p class="cf-label-text" role="status">${count}</p>
      <ul class="cf-unordered-list cf-unordered-list--plain cf-stack cf-stack--loose">
      ${results}
      </ul>
      ${pages}
    </div>`;
const filter = (name: string): string => `<cf-radio-group data-inner="${name}" name="type" label="Filter by type"></cf-radio-group>`;

export const example: Example = {
  title: 'Search results page',
  group: 'Pages',
  description:
    'The content that matches a search, as a list of titled links, with a filter by type. Under the `page-title`, a form with `role="search"` holds the search field with the text of the search in it and a `button`. A `grid` with a narrow side column holds the filter, a `radio-group` with the count of each type, and the results. A line with `role="status"` says how many results there are. Each result is a `tag` with its type, its title as a `link`, its path as `caption-text` and one sentence of the content, and the page puts the words of the search in `mark` tags. A `pagination` follows the list. A search that finds nothing shows an `empty-state` that says what to try.',
  samples: [
    {
      name: 'Results with a filter by type, and pages',
      html: `<div class="cf-stack cf-stack--loose">
  ${search('firewall')}
  <div class="cf-grid cf-grid--side-start cf-grid--side-narrow">
    ${filter('all-types')}
    ${list('12 results for "firewall"', STANDARD + CHANGE + TROUBLESHOOT + NEWS, '<cf-pagination label="Search results pages" noun="results" total-items="12" page-size="5"></cf-pagination>')}
  </div>
</div>`,
      inner: { 'all-types': { options: TYPES, value: 'all' } },
    },
    {
      name: 'Filtered to one type',
      html: `<div class="cf-stack cf-stack--loose">
  ${search('firewall')}
  <div class="cf-grid cf-grid--side-start cf-grid--side-narrow">
    ${filter('guides')}
    ${list('2 results for "firewall" in Guides', CHANGE + TROUBLESHOOT)}
  </div>
</div>`,
      inner: { guides: { options: TYPES, value: 'Guide' } },
    },
    {
      name: 'A search that finds nothing',
      html: `<div class="cf-stack cf-stack--loose">
  ${search('payroll')}
  <cf-empty-state kind="no-results" bordered heading="We found nothing for &quot;payroll&quot;" query="payroll">Check the spelling of each word, or use fewer words. You can also <a class="cf-link" href="#guides">browse all guides</a>.</cf-empty-state>
</div>`,
    },
  ],
};
