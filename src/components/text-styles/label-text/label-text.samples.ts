import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Small label",
    html: "<span class=\"cf-label-text cf-label-text--sm\">Virtual machines</span>",
  },
  {
    name: "Medium label",
    html: "<span class=\"cf-label-text\">Billing account</span>",
  },
  {
    name: "Large label",
    html: "<span class=\"cf-label-text cf-label-text--lg\">Environment</span>",
  },
];
