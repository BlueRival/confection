import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Command', html: '<p class="bx-paragraph bx-body-text">Run <code class="bx-inline-code">gcloud config get-value project</code> to check which project is active.</p>' },
  { name: 'File name in a sentence', html: '<p class="bx-paragraph bx-body-text">Store state in the bucket named in <code class="bx-inline-code">backend.tf</code>.</p>' },
  { name: 'Long value wraps', html: '<p class="bx-paragraph bx-body-text"><code class="bx-inline-code">projects/records-storefront-prod/locations/us-central1/services/storefront-batch-processor</code></p>' },
];
