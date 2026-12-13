import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default bar",
    tag: "cf-exit-this-page",
    settings: {"href": "#safe-page"},
    html: "",
  },
  {
    name: "Custom label and hint",
    tag: "cf-exit-this-page",
    settings: {"href": "#safe-page", "label": "Leave now", "hint": "Press Shift 3 times to leave"},
    html: "",
  },
  {
    name: "Bar above page content",
    html: "<cf-exit-this-page href=\"#safe-page\"></cf-exit-this-page><div class=\"cf-container cf-stack\"><p class=\"cf-eyebrow-label\">Support team</p><h1 class=\"cf-page-title\">Get help in private</h1></div>",
  },
];
