import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Document title block',
  group: 'Documents',
  description:
    'The title of a document with the office, a subtitle and the facts of the document. It is a `stack` with a brand `divider` at its top, an `eyebrow-label`, a `heading` and a `key-value-list`.',
  samples: [
    {
      name: 'Title block with all facts',
      html: `<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <p class="cf-eyebrow-label">Records office</p>
  <h1 class="cf-heading cf-heading--display-sm">
    Cloud landing zone assessment
  </h1>
  <p class="cf-lead-paragraph">
    Network, logging, and identity settings for 19 department workloads.
  </p>
  <cf-key-value-list variant="inline">
    <cf-key-value-list-row label="Date">October 28, 2026</cf-key-value-list-row>
    <cf-key-value-list-row label="Version">1.2</cf-key-value-list-row>
    <cf-key-value-list-row label="Classification">Internal</cf-key-value-list-row>
    <cf-key-value-list-row label="Prepared by">Platform team</cf-key-value-list-row>
  </cf-key-value-list>
</header>`,
    },
    {
      name: 'Title block with the title only',
      html: `<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <h1 class="cf-heading cf-heading--display-sm">Annual security report</h1>
</header>`,
    },
  ],
};
