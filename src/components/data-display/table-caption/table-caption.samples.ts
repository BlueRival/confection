import type { Sample } from '../../../../spec-support/sample.ts';

const table = (caption: string): string => `<table class="bx-table">${caption}<thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Workload</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Monthly cost</th></tr></thead><tbody class="bx-table__body"><tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">storefront-prod</th><td class="bx-table__cell bx-numeric-cell">$12,480</td></tr><tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">analytics-prod</th><td class="bx-table__cell bx-numeric-cell">$8,340</td></tr></tbody></table>`;

export const samples: readonly Sample[] = [
  { name: 'Title only', html: table('<caption class="bx-table-caption"><span class="bx-table-caption__title">Cost by workload</span></caption>') },
  { name: 'Title and note', html: table('<caption class="bx-table-caption"><span class="bx-table-caption__title">Cost by workload</span><span class="bx-table-caption__note">Monthly costs in US dollars, November 2026</span></caption>') },
  { name: 'Caption at the end', html: table('<caption class="bx-table-caption bx-table-caption--end"><span class="bx-table-caption__title">Cost by workload</span><span class="bx-table-caption__note">Source: billing export</span></caption>') },
];
