import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default line', html: '<div class="bx-stack bx-stack--tight"><p class="bx-body-text">Production moved on October 14, 2026.</p><hr class="bx-divider"><p class="bx-body-text">The old cluster retires on December 15, 2026.</p></div>' },
  { name: 'Strong line', html: '<div class="bx-stack bx-stack--tight"><p class="bx-body-text">Summary of the month.</p><hr class="bx-divider bx-divider--strong"><p class="bx-body-text">Open work.</p></div>' },
  { name: 'With space above and below', html: '<div><h2 class="bx-section-heading">Project summary</h2><hr class="bx-divider bx-divider--spaced"><h2 class="bx-section-heading">Open work</h2></div>' },
];
