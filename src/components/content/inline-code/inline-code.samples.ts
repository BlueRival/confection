import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Command',
    html: '<p class="cf-paragraph cf-body-text">Run <code class="cf-inline-code">cloud config get-value project</code> to check which project is active.</p>',
  },
  {
    name: 'File name in a sentence',
    html: '<p class="cf-paragraph cf-body-text">Store state in the bucket named in <code class="cf-inline-code">backend.tf</code>.</p>',
  },
  {
    name: 'Long value wraps',
    html: '<p class="cf-paragraph cf-body-text"><code class="cf-inline-code">projects/records-storefront-prod/locations/central-1/services/storefront-batch-processor</code></p>',
  },
];
