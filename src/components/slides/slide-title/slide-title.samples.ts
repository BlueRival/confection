import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Title slide heading',
    html: '<section class="bx-slide-title bx-slide-title--title-slide bx-slide-title--preview"><div class="bx-slide-title__heading"><p class="bx-slide-title__eyebrow">Records team</p><h1 class="bx-slide-title__title">Greenfield cloud platform: 2026 progress</h1><p class="bx-slide-title__subtitle">What 19 business units have moved, what remains, and the plan for 2027.</p></div></section>',
  },
  {
    name: 'Section slide heading',
    html: '<section class="bx-slide-title bx-slide-title--section-slide bx-slide-title--preview"><div class="bx-slide-title__heading"><p class="bx-slide-title__eyebrow">Section 2 of 4</p><h1 class="bx-slide-title__title">The greenfield landing zone</h1><p class="bx-slide-title__subtitle">How the organization, folders, shared network, and VPN fit together.</p></div></section>',
  },
  {
    name: 'Content slide heading with figures',
    html: '<section class="bx-slide-title bx-slide-title--preview"><div class="bx-slide-title__heading"><p class="bx-slide-title__eyebrow">Adoption</p><h2 class="bx-slide-title__title">Business units moved 1,284 projects to greenfield</h2></div><div class="bx-slide-title__body"><div class="bx-grid bx-grid--cols-3"><div class="bx-stat-block"><p class="bx-stat-block__label">Business units on the landing zone</p><p class="bx-stat-block__value">19</p></div><div class="bx-stat-block"><p class="bx-stat-block__label">Active cloud projects</p><p class="bx-stat-block__value">1,284</p></div><div class="bx-stat-block"><p class="bx-stat-block__label">Median time to provision</p><p class="bx-stat-block__value">3.5 hours</p></div></div></div></section>',
  },
];
