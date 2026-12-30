import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Draft marker',
  group: 'Documents',
  description:
    'A mark that says a document is not approved yet, with its version. It is a `tag` with the word "Draft" and a line of `caption-text`. Take it away when the document is approved.',
  samples: [
    {
      name: 'Beside the title of a document',
      html: `<div class="cf-stack">
  <div class="cf-cluster">
    <cf-tag label="Draft" icon-name="edit"></cf-tag>
    <span class="cf-caption-text">Version 0.3, October 30, 2026</span>
  </div>
  <h2 class="cf-heading">Remote work policy</h2>
</div>`,
    },
    {
      name: 'Above a page under review',
      html: `<div class="cf-cluster">
  <cf-tag label="Draft" icon-name="edit"></cf-tag>
  <span class="cf-caption-text">Not approved. Do not share outside the team.</span>
</div>`,
    },
  ],
};
