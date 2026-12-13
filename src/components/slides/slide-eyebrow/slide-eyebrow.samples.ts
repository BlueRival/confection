import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Label only',
    html: '<p class="bx-slide-eyebrow"><span class="bx-slide-eyebrow__label">Adoption</span></p>',
  },
  {
    name: 'With index and rule',
    html: '<p class="bx-slide-eyebrow bx-slide-eyebrow--ruled"><span class="bx-slide-eyebrow__index">02</span><span class="bx-slide-eyebrow__label">Where we are</span></p>',
  },
  {
    name: 'On a brand strip',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><p class="bx-slide-eyebrow bx-slide-eyebrow--ruled bx-slide-eyebrow--on-brand"><span class="bx-slide-eyebrow__index">03</span><span class="bx-slide-eyebrow__label">Security</span></p></div></div></div>',
  },
];
