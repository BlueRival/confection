import type { Example } from '../../spec-support/sample.ts';

const LOGO =
  '<svg width="64" height="64" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle></svg>';
const fact = ([label, value]: readonly [string, string]): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;
const cover = (title: string, lead: string, facts: readonly (readonly [string, string])[]): string => `<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Cover page">
    <div class="cf-document-page__body">
      <div class="cf-stack cf-stack--loose">
        ${LOGO}
        <header class="cf-stack">
          <p class="cf-eyebrow-label">Records office</p>
          <h1 class="cf-page-title">${title}</h1>
          <p class="cf-lead-paragraph">${lead}</p>
        </header>
        <hr class="cf-divider">
        <cf-key-value-list>${facts.map(fact).join('')}</cf-key-value-list>
      </div>
    </div>
  </section>
</div>`;

export const example: Example = {
  title: 'Cover page',
  group: 'Documents',
  description:
    'The first page of a report: whose it is, what it is, and the facts a reader files it by. It is a `document-page` with a `stack`: the logo, an `eyebrow-label`, the `page-title`, a `lead-paragraph`, and under a `divider` a `key-value-list` with the date, the version, the handling level and the author. The cover has no page number.',
  samples: [
    {
      name: 'A report with four facts',
      html: cover(
        'Quarterly platform report',
        'Spend, security findings and recommendations for July 1 to September 30, 2026, with a decision on a virtual machine commitment.',
        [
          ['Date', 'October 30, 2026'],
          ['Version', '1.0'],
          ['Classification', 'Internal'],
          ['Prepared by', 'Records office platform team'],
        ],
      ),
    },
    {
      name: 'A draft with two facts',
      html: cover('Storefront migration plan', 'How the storefront portal moves to the landing zone in 3 phases in 2027.', [
        ['Date', 'November 12, 2026'],
        ['Version', 'Draft 3'],
      ]),
    },
  ],
};
