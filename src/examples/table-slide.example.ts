import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

export const example: Example = {
  title: 'Table slide',
  group: 'Slides',
  description:
    'Up to 6 rows that the audience has to read exactly, under a title that states what they show. It is a `slide-frame` with a `table`, whose cells can hold a state with its color, and a plain `callout` with what to do. The full table goes on an appendix slide.',
  samples: [
    {
      name: 'Workloads and their state',
      html: slide({
        id: 'table-ready',
        title: '2 of 4 workloads are ready for the cutover',
        page: 9,
        body: `<cf-table data-inner="ready" label="Workloads and their state before the cutover"></cf-table>
<cf-callout variant="neutral" plain>Close the 2 critical findings of the booking intake before December 8.</cf-callout>`,
        source: 'Readiness review, October 30, 2026',
      }),
      inner: {
        ready: {
          columns: [{ label: 'Team' }, { label: 'Workload' }, { label: 'Critical findings', numeric: true }, { label: 'State' }],
          rows: [
            ['Records', 'Storefront portal', '0', { text: 'Ready', tone: 'success' }],
            ['Permits', 'Booking intake', '2', { text: 'Blocked', tone: 'error' }],
            ['Finance', 'Billing export', '0', { text: 'Ready', tone: 'success' }],
            ['Parks', 'Trail map', '0', { text: 'At risk', tone: 'warning' }],
          ],
        },
      },
    },
  ],
};
