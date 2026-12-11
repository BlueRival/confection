import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Closed",
    tag: "bx-official-banner",
    settings: {"open": false},
    html: "",
  },
  {
    name: "Open with explanation",
    tag: "bx-official-banner",
    settings: {"open": true},
    html: "",
  },
  {
    name: "Open above a page",
    tag: "bx-official-banner",
    settings: {"open": true},
    html: "<div class=\"bx-container\"><div class=\"bx-stack bx-stack--loose\"><p class=\"bx-eyebrow-label\">Example service</p><h1 class=\"bx-page-title\">Renew your registration</h1></div></div>",
  },
];
