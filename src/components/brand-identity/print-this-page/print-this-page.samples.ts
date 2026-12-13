import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default label",
    tag: "bx-print-this-page",
    html: "",
  },
  {
    name: "Custom label",
    tag: "bx-print-this-page",
    settings: {"label": "Print your confirmation"},
    html: "",
  },
  {
    name: "Inside a confirmation card",
    html: "<bx-card><div class=\"bx-stack\"><p class=\"bx-eyebrow-label\">Records team</p><h2 class=\"bx-section-heading\">Your renewal is confirmed</h2><bx-key-value-list><bx-key-value-list-row label=\"Reference number\">REC-2026-048213</bx-key-value-list-row><bx-key-value-list-row label=\"Renewed on\">October 31, 2026</bx-key-value-list-row><bx-key-value-list-row label=\"Valid through\">October 31, 2027</bx-key-value-list-row></bx-key-value-list><p class=\"bx-paragraph bx-body-text\">Print this page and keep it with your records.</p><div class=\"bx-cluster\"><bx-print-this-page></bx-print-this-page></div></div></bx-card>",
  },
];
