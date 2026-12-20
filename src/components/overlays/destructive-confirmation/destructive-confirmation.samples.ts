import type { Sample } from '../../../../spec-support/sample.ts';

const row = (name: string, action: string): string =>
  `<li class="cf-destructive-confirmation__row"><span class="cf-body-text cf-destructive-confirmation__name">${name}</span><cf-button variant="tertiary" size="sm">${action}</cf-button></li>`;
const list = (rows: readonly string[]): string => `<ul class="cf-destructive-confirmation__list" role="list">${rows.join('')}</ul>`;

export const samples: readonly Sample[] = [
  {
    name: 'Saved views that can be removed',
    html: list([row('Open findings', 'Remove'), row('High severity this month', 'Remove'), row('Records team projects', 'Remove')]),
  },
  {
    name: 'People with access',
    html: list([
      row('Jordan Reyes', 'Remove access'),
      row('Maria Santos', 'Remove access'),
      row('Priya Natarajan', 'Remove access'),
      row('Daniel Ortiz', 'Remove access'),
    ]),
  },
  {
    name: 'One long name in the list',
    html: list([
      row('storefront-prod-exports-archive-2026-with-a-very-long-name-that-wraps-onto-more-than-one-line', 'Remove'),
      row('storefront-dev', 'Remove'),
    ]),
  },
];
