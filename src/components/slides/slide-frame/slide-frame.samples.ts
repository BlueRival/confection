import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Light frame with figures',
    html: '<section class="cf-slide-frame" aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"><header class="cf-slide-frame__header"><p class="cf-slide-eyebrow"><span class="cf-slide-eyebrow__label">Adoption</span></p><h2 class="cf-slide-frame__title" id="slide-production-workloads-grew-from-6-to-47-i">Production workloads grew from 6 to 47 in 2026</h2><p class="cf-slide-frame__lead">Seven of 19 business units now run production systems in the landing zone.</p></header><div class="cf-slide-frame__body "><div class="cf-grid cf-grid--cols-3"><div class="cf-stat-block"><p class="cf-stat-block__label">Workloads in production</p><p class="cf-stat-block__value">47</p></div><div class="cf-stat-block"><p class="cf-stat-block__label">Business units onboarded</p><p class="cf-stat-block__value">7 of 19</p></div><div class="cf-stat-block"><p class="cf-stat-block__label">Spend against budget</p><p class="cf-stat-block__value">88 percent</p></div></div></div><div class="cf-slide-frame__source"><p class="cf-slide-source-line"><span class="cf-slide-source-line__label">Source:</span> Cloud billing export, October 31, 2026</p></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">7</p></div></footer></section>',
  },
  {
    name: 'Brand frame with centered header',
    html: '<section class="cf-slide-frame cf-slide-frame--brand" aria-labelledby="slide-the-greenfield-landing-zone"><header class="cf-slide-frame__header cf-slide-frame__header--centered"><p class="cf-slide-eyebrow cf-slide-eyebrow--on-brand"><span class="cf-slide-eyebrow__label">Section 2 of 4</span></p><h2 class="cf-slide-frame__title" id="slide-the-greenfield-landing-zone">The greenfield landing zone</h2><p class="cf-slide-frame__lead">How the organization, folders, shared network, and VPN fit together.</p></header><footer class="cf-slide-footer cf-slide-footer--on-brand"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number cf-slide-number--on-brand">9</p></div></footer></section>',
  },
  {
    name: 'Centered title with no footer',
    html: '<section class="cf-slide-frame" aria-labelledby="slide-cloud-adoption-at-the-agency"><header class="cf-slide-frame__header cf-slide-frame__header--centered"><p class="cf-slide-eyebrow"><span class="cf-slide-eyebrow__label">Executive briefing</span></p><h2 class="cf-slide-frame__title" id="slide-cloud-adoption-at-the-agency">Cloud adoption at the agency</h2><p class="cf-slide-frame__lead">The greenfield landing zone and the decisions needed for 2027.</p></header></section>',
  },
];
