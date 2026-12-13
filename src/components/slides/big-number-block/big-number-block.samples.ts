import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Spend down, better',
    html: '<div class="cf-big-number-block"><p class="cf-big-number-block__label">Monthly cloud spend</p><p class="cf-big-number-block__value">$412K</p><p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">Down $38K from September</p></div>',
  },
  {
    name: 'Hero size, worse',
    html: '<div class="cf-big-number-block cf-big-number-block--hero cf-big-number-block--centered"><p class="cf-big-number-block__label">Average days to close a finding</p><p class="cf-big-number-block__value">12</p><p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse">Up 3 days from September</p></div>',
  },
  {
    name: 'Compact, no change, on brand',
    html: '<div class="cf-page-header-block"><div class="cf-page-header-block__bar"><div class="cf-container"><div class="cf-big-number-block cf-big-number-block--compact cf-big-number-block--on-brand"><p class="cf-big-number-block__label">Business units onboarded</p><p class="cf-big-number-block__value">19</p><p class="cf-big-number-block__comparison cf-big-number-block__comparison--flat">No change from September</p></div></div></div></div>',
  },
];
