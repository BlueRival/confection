import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Plain row',
    html: '<ol class="cf-ordered-list cf-ordered-list--plain"><li class="cf-agenda-item"><span class="cf-agenda-item__number">1</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">Where cloud adoption stands</span></div><span class="cf-agenda-item__duration">10 min</span></li></ol>',
  },
  {
    name: 'Current section',
    html: '<ol class="cf-ordered-list cf-ordered-list--plain"><li class="cf-agenda-item" aria-current="step"><span class="cf-agenda-item__number">2</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">The greenfield landing zone</span><span class="cf-agenda-item__current-label">Current section</span></div><span class="cf-agenda-item__duration">10 min</span></li></ol>',
  },
  {
    name: 'Four rows on a brand strip',
    html: '<div class="cf-page-header-block"><div class="cf-page-header-block__bar"><div class="cf-container"><ol class="cf-ordered-list cf-ordered-list--plain"><li class="cf-agenda-item cf-agenda-item--on-brand"><span class="cf-agenda-item__number">1</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">Where cloud adoption stands</span></div><span class="cf-agenda-item__duration">10 min</span></li><li class="cf-agenda-item cf-agenda-item--on-brand"><span class="cf-agenda-item__number">2</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">The greenfield landing zone</span></div><span class="cf-agenda-item__duration">10 min</span></li><li class="cf-agenda-item cf-agenda-item--on-brand"><span class="cf-agenda-item__number">3</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">Migration plan for the storefront portal</span></div><span class="cf-agenda-item__duration">15 min</span></li><li class="cf-agenda-item cf-agenda-item--on-brand"><span class="cf-agenda-item__number">4</span><div class="cf-agenda-item__body"><span class="cf-agenda-item__title">Decisions needed</span></div><span class="cf-agenda-item__duration">10 min</span></li></ol></div></div></div>',
  },
];
