import type { Sample } from '../../../../spec-support/sample.ts';

const table = (caption: string): string =>
  `<table class="cf-table">${caption}<thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Workload</th><th scope="col" class="cf-table__header-cell cf-numeric-cell">Monthly cost</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">storefront-prod</th><td class="cf-table__cell cf-numeric-cell">$12,480</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">analytics-prod</th><td class="cf-table__cell cf-numeric-cell">$8,340</td></tr></tbody></table>`;

export const samples: readonly Sample[] = [
  { name: 'Title only', html: table('<caption class="cf-table-caption"><span class="cf-table-caption__title">Cost by workload</span></caption>') },
  {
    name: 'Title and note',
    html: table(
      '<caption class="cf-table-caption"><span class="cf-table-caption__title">Cost by workload</span><span class="cf-table-caption__note">Monthly costs in US dollars, November 2026</span></caption>',
    ),
  },
  {
    name: 'Caption at the end',
    html: table(
      '<caption class="cf-table-caption cf-table-caption--end"><span class="cf-table-caption__title">Cost by workload</span><span class="cf-table-caption__note">Source: billing export</span></caption>',
    ),
  },
];
