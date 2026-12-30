import type { Example } from '../../spec-support/sample.ts';

const HELP = `<cf-card variant="subtle" heading="Get help" heading-level="2"><div class="cf-stack cf-stack--tight">
      <p class="cf-body-text">The platform support team answers questions about the service.</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="Email"><a class="cf-link" href="#email">support@example.test</a></cf-key-value-list-row>
        <cf-key-value-list-row label="Phone">303-555-0142</cf-key-value-list-row>
        <cf-key-value-list-row label="Hours">Weekdays, 7:00 a.m. to 5:00 p.m. UTC</cf-key-value-list-row>
      </cf-key-value-list>
    </div></cf-card>`;
const page = (state: string): string => `<div class="cf-container cf-container--flush"><div class="cf-grid cf-grid--side-end">
  ${state}
  ${HELP}
</div></div>`;

export const example: Example = {
  title: 'Error page',
  group: 'Pages',
  description:
    'A whole page that could not be shown: what went wrong in plain words, where to go next, and how to get help. It is a `grid` with a side column. The main column is an `empty-state` of the kind `error` at page size: the heading, one to three sentences, a button and a link, and for a fault on the server the reference code and the time. The side column is a subtle `card` with a `key-value-list` of the ways to reach support. The code of the error stands in the heading, after the words. Never blame the reader.',
  samples: [
    {
      name: 'Page not found',
      html: page(
        `<cf-empty-state kind="empty" page heading="Page not found (error 404)" heading-level="1">The address may be wrong, or the page may have moved. Check the address, or go to the home page.<cf-button slot="actions" href="#home">Go to the home page</cf-button><cf-button slot="actions" variant="tertiary" href="#projects">Browse all projects</cf-button></cf-empty-state>`,
      ),
    },
    {
      name: 'A fault on the server, with a reference',
      html: page(
        `<cf-empty-state kind="error" page heading="We could not show this page (error 500)" heading-level="1" reference="7F3K-92QD" time="14:32 UTC" status-href="#status">This is a problem on our side. Your data is safe and nothing was changed. Try again in a few minutes.</cf-empty-state>`,
      ),
    },
  ],
};
