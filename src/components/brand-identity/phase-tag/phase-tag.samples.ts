import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Alpha",
    html: "<div class=\"cf-cluster\"><span class=\"cf-phase-tag cf-phase-tag--alpha\">Alpha</span></div>",
  },
  {
    name: "Beta",
    html: "<div class=\"cf-cluster\"><span class=\"cf-phase-tag cf-phase-tag--beta\">Beta</span></div>",
  },
  {
    name: "Pilot in a banner",
    html: "<cf-card variant=\"subtle\"><p class=\"cf-body-text\"><span class=\"cf-phase-tag cf-phase-tag--pilot\">Pilot</span> This is a new service. Your feedback will help us improve it. <cf-link href=\"#feedback\">Send feedback about the request form</cf-link></p></cf-card>",
  },
];
