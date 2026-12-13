import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Confidential with a note",
    tag: "cf-confidential-label",
    settings: {"level": "confidential", "note": "Share only with Records team staff."},
    html: "",
  },
  {
    name: "Restricted with a note",
    tag: "cf-confidential-label",
    settings: {"level": "restricted", "note": "Do not copy or forward. Open only on a managed device."},
    html: "",
  },
  {
    name: "Confidential across the page",
    tag: "cf-confidential-label",
    settings: {"level": "confidential", "block": true},
    html: "",
  },
];
