import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Container with side padding",
    html: "<div class=\"cf-container\"><cf-card variant=\"subtle\"><p>Content inside the container stops at the maximum content width.</p></cf-card></div>",
  },
  {
    name: "Flush container, no side padding",
    html: "<div class=\"cf-container cf-container--flush\"><cf-card variant=\"subtle\"><p>Content inside the container stops at the maximum content width.</p></cf-card></div>",
  },
  {
    name: "Container holding a stack",
    html: "<div class=\"cf-container\"><div class=\"cf-stack\"><h2 class=\"cf-section-heading\">Requirements</h2><p class=\"cf-body-text\">Each workload meets these requirements before it moves to production.</p></div></div>",
  },
];
