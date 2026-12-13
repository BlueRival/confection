import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Alpha",
    html: "<div class=\"bx-cluster\"><span class=\"bx-phase-tag bx-phase-tag--alpha\">Alpha</span></div>",
  },
  {
    name: "Beta",
    html: "<div class=\"bx-cluster\"><span class=\"bx-phase-tag bx-phase-tag--beta\">Beta</span></div>",
  },
  {
    name: "Pilot in a banner",
    html: "<bx-card variant=\"subtle\"><p class=\"bx-body-text\"><span class=\"bx-phase-tag bx-phase-tag--pilot\">Pilot</span> This is a new service. Your feedback will help us improve it. <bx-link href=\"#feedback\">Send feedback about the request form</bx-link></p></bx-card>",
  },
];
