import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Summary of a platform",
    html: "<p class=\"cf-lead-paragraph\">The storefront platform runs in the new organization. Batch processing finishes 40 percent faster than on the old cluster.</p>",
  },
  {
    name: "Summary of a report",
    html: "<p class=\"cf-lead-paragraph\">19 teams run workloads in the new organization. Monthly cloud spend fell to 412 thousand dollars, and open security findings fell by 31 percent.</p>",
  },
  {
    name: "Short summary",
    html: "<p class=\"cf-lead-paragraph\">Ingestion pipelines are in test. Production cutover is planned for January 2027.</p>",
  },
];
