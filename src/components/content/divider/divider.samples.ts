import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Default line',
    html: '<div class="cf-stack cf-stack--tight"><p class="cf-body-text">Production moved on October 14, 2026.</p><hr class="cf-divider"><p class="cf-body-text">The old cluster retires on December 15, 2026.</p></div>',
  },
  {
    name: 'Strong line',
    html: '<div class="cf-stack cf-stack--tight"><p class="cf-body-text">Summary of the month.</p><hr class="cf-divider cf-divider--strong"><p class="cf-body-text">Open work.</p></div>',
  },
  {
    name: 'With space above and below',
    html: '<div><h2 class="cf-section-heading">Project summary</h2><hr class="cf-divider cf-divider--spaced"><h2 class="cf-section-heading">Open work</h2></div>',
  },
];
