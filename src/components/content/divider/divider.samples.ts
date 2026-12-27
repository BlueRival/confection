import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Lines across the page: subtle, strong, and with space around it',
    html: '<div class="cf-stack cf-stack--tight"><p class="cf-body-text">Production moved on October 14, 2026.</p><hr class="cf-divider"><p class="cf-body-text">The old cluster retires on December 15, 2026.</p><hr class="cf-divider cf-divider--strong"><p class="cf-body-text">Open work.</p><hr class="cf-divider cf-divider--spaced"><p class="cf-body-text">Related pages.</p></div>',
  },
  {
    name: 'Upright lines in a row',
    html: '<div class="cf-stack"><div class="cf-cluster"><span class="cf-body-text">Denver</span><hr class="cf-divider cf-divider--vertical" aria-orientation="vertical"><span class="cf-body-text">Phoenix</span><hr class="cf-divider cf-divider--vertical" aria-orientation="vertical"><span class="cf-body-text">Dallas</span></div><div class="cf-cluster"><p class="cf-body-text">Summary<br>of the month</p><hr class="cf-divider cf-divider--vertical cf-divider--strong cf-divider--spaced" aria-orientation="vertical"><p class="cf-body-text">Open<br>work</p></div></div>',
  },
  {
    name: 'In the brand colors: at the top of a card, thick, and upright',
    html: '<div class="cf-stack cf-stack--loose"><cf-card heading="Page header or email"><div slot="media" class="cf-divider cf-divider--brand" aria-hidden="true"></div><p>The line sits at the top edge and is as thick as the heavy lines of the brand.</p></cf-card><cf-card heading="Document cover or slide"><div slot="media" class="cf-divider cf-divider--brand cf-divider--thick" aria-hidden="true"></div><p>The thick line is 8 pixels.</p></cf-card><div class="cf-cluster"><div class="cf-divider cf-divider--vertical cf-divider--brand" aria-hidden="true"></div><p class="cf-body-text">An upright line<br>beside a short text</p><div class="cf-divider cf-divider--vertical cf-divider--brand cf-divider--thick" aria-hidden="true"></div><p class="cf-body-text">The same line,<br>thick</p></div></div>',
  },
];
