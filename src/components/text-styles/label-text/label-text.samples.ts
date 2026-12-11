import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Small label",
    html: "<span class=\"bx-label-text bx-label-text--sm\">Virtual machines</span>",
  },
  {
    name: "Medium label",
    html: "<span class=\"bx-label-text\">Billing account</span>",
  },
  {
    name: "Large label",
    html: "<span class=\"bx-label-text bx-label-text--lg\">Environment</span>",
  },
];
