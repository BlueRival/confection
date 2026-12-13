import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Light frame with figures',
    html: '<section class="bx-slide-frame" aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"><header class="bx-slide-frame__header"><p class="bx-slide-eyebrow"><span class="bx-slide-eyebrow__label">Adoption</span></p><h2 class="bx-slide-frame__title" id="slide-production-workloads-grew-from-6-to-47-i">Production workloads grew from 6 to 47 in 2026</h2><p class="bx-slide-frame__lead">Seven of 19 business units now run production systems in the landing zone.</p></header><div class="bx-slide-frame__body "><div class="bx-grid bx-grid--cols-3"><div class="bx-stat-block"><p class="bx-stat-block__label">Workloads in production</p><p class="bx-stat-block__value">47</p></div><div class="bx-stat-block"><p class="bx-stat-block__label">Business units onboarded</p><p class="bx-stat-block__value">7 of 19</p></div><div class="bx-stat-block"><p class="bx-stat-block__label">Spend against budget</p><p class="bx-stat-block__value">88 percent</p></div></div></div><div class="bx-slide-frame__source"><p class="bx-slide-source-line"><span class="bx-slide-source-line__label">Source:</span> Cloud billing export, October 31, 2026</p></div><footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number">7</p></div></footer></section>',
  },
  {
    name: 'Brand frame with centered header',
    html: '<section class="bx-slide-frame bx-slide-frame--brand" aria-labelledby="slide-the-greenfield-landing-zone"><header class="bx-slide-frame__header bx-slide-frame__header--centered"><p class="bx-slide-eyebrow bx-slide-eyebrow--on-brand"><span class="bx-slide-eyebrow__label">Section 2 of 4</span></p><h2 class="bx-slide-frame__title" id="slide-the-greenfield-landing-zone">The greenfield landing zone</h2><p class="bx-slide-frame__lead">How the organization, folders, shared network, and VPN fit together.</p></header><footer class="bx-slide-footer bx-slide-footer--on-brand"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number bx-slide-number--on-brand">9</p></div></footer></section>',
  },
  {
    name: 'Centered title with no footer',
    html: '<section class="bx-slide-frame" aria-labelledby="slide-cloud-adoption-at-the-agency"><header class="bx-slide-frame__header bx-slide-frame__header--centered"><p class="bx-slide-eyebrow"><span class="bx-slide-eyebrow__label">Executive briefing</span></p><h2 class="bx-slide-frame__title" id="slide-cloud-adoption-at-the-agency">Cloud adoption at the agency</h2><p class="bx-slide-frame__lead">The greenfield landing zone and the decisions needed for 2027.</p></header></section>',
  },
];
