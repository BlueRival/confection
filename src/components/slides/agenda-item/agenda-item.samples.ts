import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Plain row',
    html: '<ol class="bx-ordered-list bx-ordered-list--plain"><li class="bx-agenda-item"><span class="bx-agenda-item__number">1</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">Where cloud adoption stands</span></div><span class="bx-agenda-item__duration">10 min</span></li></ol>',
  },
  {
    name: 'Current section',
    html: '<ol class="bx-ordered-list bx-ordered-list--plain"><li class="bx-agenda-item" aria-current="step"><span class="bx-agenda-item__number">2</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">The greenfield landing zone</span><span class="bx-agenda-item__current-label">Current section</span></div><span class="bx-agenda-item__duration">10 min</span></li></ol>',
  },
  {
    name: 'Four rows on a brand strip',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><ol class="bx-ordered-list bx-ordered-list--plain"><li class="bx-agenda-item bx-agenda-item--on-brand"><span class="bx-agenda-item__number">1</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">Where cloud adoption stands</span></div><span class="bx-agenda-item__duration">10 min</span></li><li class="bx-agenda-item bx-agenda-item--on-brand"><span class="bx-agenda-item__number">2</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">The greenfield landing zone</span></div><span class="bx-agenda-item__duration">10 min</span></li><li class="bx-agenda-item bx-agenda-item--on-brand"><span class="bx-agenda-item__number">3</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">Migration plan for the storefront portal</span></div><span class="bx-agenda-item__duration">15 min</span></li><li class="bx-agenda-item bx-agenda-item--on-brand"><span class="bx-agenda-item__number">4</span><div class="bx-agenda-item__body"><span class="bx-agenda-item__title">Decisions needed</span></div><span class="bx-agenda-item__duration">10 min</span></li></ol></div></div></div>',
  },
];
