import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default bar",
    tag: "bx-exit-this-page",
    settings: {"href": "#safe-page"},
    html: "",
  },
  {
    name: "Custom label and hint",
    tag: "bx-exit-this-page",
    settings: {"href": "#safe-page", "label": "Leave now", "hint": "Press Shift 3 times to leave"},
    html: "",
  },
  {
    name: "Bar above page content",
    tag: "bx-exit-this-page",
    settings: {"href": "#safe-page"},
    html: "<div class=\"bx-container bx-stack\"><p class=\"bx-eyebrow-label\">Support team</p><h1 class=\"bx-page-title\">Get help in private</h1></div>",
  },
];
