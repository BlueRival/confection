import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Label only',
    html: '<p class="cf-slide-eyebrow"><span class="cf-slide-eyebrow__label">Adoption</span></p>',
  },
  {
    name: 'With index and rule',
    html: '<p class="cf-slide-eyebrow cf-slide-eyebrow--ruled"><span class="cf-slide-eyebrow__index">02</span><span class="cf-slide-eyebrow__label">Where we are</span></p>',
  },
  {
    name: 'On a brand strip',
    html: '<div class="cf-page-header-block"><div class="cf-page-header-block__bar"><div class="cf-container"><p class="cf-slide-eyebrow cf-slide-eyebrow--ruled cf-slide-eyebrow--on-brand"><span class="cf-slide-eyebrow__index">03</span><span class="cf-slide-eyebrow__label">Security</span></p></div></div></div>',
  },
];
