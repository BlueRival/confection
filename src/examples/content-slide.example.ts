import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

export const example: Example = {
  title: 'Content slide',
  group: 'Slides',
  description:
    'One message, and the few facts that support it. It is a `slide-frame` whose title states the message, with a lead line, an `unordered-list`, and a plain `callout` for what the audience should do.',
  samples: [
    {
      name: 'A list, and what to do',
      html: slide({
        id: 'content-findings',
        eyebrow: 'Security',
        title: 'Open critical findings fell from 13 to 4 in two months',
        lead: 'Fixes at the level of the organization closed most of them at once.',
        page: 7,
        body: `<cf-unordered-list spaced>
  <li>Automatic scans run on every project each night.</li>
  <li>7 findings closed when public storage was turned off for all teams.</li>
  <li>The 4 that are open belong to 2 projects, and each has an owner.</li>
</cf-unordered-list>
<cf-callout variant="neutral" plain>Close the last 4 findings before the cutover on December 8.</cf-callout>`,
        source: 'Security scan of October 30, 2026',
      }),
    },
  ],
};
