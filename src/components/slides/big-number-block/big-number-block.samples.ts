import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Spend down, better',
    html: '<div class="bx-big-number-block"><p class="bx-big-number-block__label">Monthly cloud spend</p><p class="bx-big-number-block__value">$412K</p><p class="bx-big-number-block__comparison bx-big-number-block__comparison--down bx-big-number-block__comparison--better">Down $38K from September</p></div>',
  },
  {
    name: 'Hero size, worse',
    html: '<div class="bx-big-number-block bx-big-number-block--hero bx-big-number-block--centered"><p class="bx-big-number-block__label">Average days to close a finding</p><p class="bx-big-number-block__value">12</p><p class="bx-big-number-block__comparison bx-big-number-block__comparison--up bx-big-number-block__comparison--worse">Up 3 days from September</p></div>',
  },
  {
    name: 'Compact, no change, on brand',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><div class="bx-big-number-block bx-big-number-block--compact bx-big-number-block--on-brand"><p class="bx-big-number-block__label">Business units onboarded</p><p class="bx-big-number-block__value">19</p><p class="bx-big-number-block__comparison bx-big-number-block__comparison--flat">No change from September</p></div></div></div></div>',
  },
];
