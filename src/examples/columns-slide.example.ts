import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const card = (heading: string, text: string): string => `<cf-card heading="${heading}"><p class="cf-body-text">${text}</p></cf-card>`;

export const example: Example = {
  title: 'Columns slide',
  group: 'Slides',
  description:
    'Two or three things side by side that a reader compares or reads in order. It is a `slide-frame` with a `grid` of two or three columns in its body. A column is a heading over a list, or a `card`. The columns stack on a narrow window. Keep to three columns: a fourth does not read from the back of a room.',
  samples: [
    {
      name: 'Two columns of text',
      html: slide({
        id: 'columns-two',
        title: 'Business units and the platform team each have defined responsibilities',
        page: 8,
        body: `<div class="cf-grid cf-grid--cols-2">
  <section class="cf-stack">
    <h3 class="cf-heading cf-heading--title-sm">What business units get</h3>
    <cf-unordered-list>
      <li>A project for each environment in the business unit folder</li>
      <li>Security controls applied at the organization</li>
      <li>A shared network connected to on-premises by VPN</li>
    </cf-unordered-list>
  </section>
  <section class="cf-stack">
    <h3 class="cf-heading cf-heading--title-sm">What business units provide</h3>
    <cf-ordered-list>
      <li>A named technical owner</li>
      <li>A cost center for billing</li>
      <li>An architecture review before production</li>
    </cf-ordered-list>
  </section>
</div>`,
      }),
    },
    {
      name: 'Three cards in order',
      html: slide({
        id: 'columns-three',
        title: 'The landing zone has 3 layers that business units reuse',
        page: 10,
        body: `<div class="cf-grid cf-grid--cols-3">
  ${card('1. Organization policy', 'Security rules apply to every project before a business unit adds a workload.')}
  ${card('2. Folders per business unit', 'Each business unit has a folder, and each workload has a project in it.')}
  ${card('3. Shared network and VPN', 'Business unit networks connect to on-premises through one hub.')}
</div>`,
      }),
    },
  ],
};
