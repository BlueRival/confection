import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Container with side padding",
    html: "<div class=\"bx-container\"><bx-card variant=\"subtle\"><p>Content inside the container stops at the maximum content width.</p></bx-card></div>",
  },
  {
    name: "Flush container, no side padding",
    html: "<div class=\"bx-container bx-container--flush\"><bx-card variant=\"subtle\"><p>Content inside the container stops at the maximum content width.</p></bx-card></div>",
  },
  {
    name: "Container holding a stack",
    html: "<div class=\"bx-container\"><div class=\"bx-stack\"><h2 class=\"bx-section-heading\">Requirements</h2><p class=\"bx-body-text\">Each workload meets these requirements before it moves to production.</p></div></div>",
  },
];
