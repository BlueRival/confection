import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A category that can be removed',
    tag: 'cf-tag',
    settings: { label: 'Records team', iconName: 'shield', removable: true },
    html: '',
  },
  {
    name: 'States, and changes of a figure',
    html: '<div class="cf-stack"><div class="cf-cluster"><cf-tag tone="success" mark="tone" label="Approved"></cf-tag><cf-tag tone="warning" mark="tone" label="Waiting for approval"></cf-tag><cf-tag tone="error" mark="tone" label="Declined"></cf-tag><cf-tag tone="info" mark="tone" label="In review"></cf-tag><cf-tag mark="tone" label="Draft"></cf-tag></div><div class="cf-cluster"><cf-tag tone="success" mark="increase" label="12.4%"></cf-tag><cf-tag tone="error" mark="decrease" label="38 orders"></cf-tag><cf-tag mark="unchanged" label="0%"></cf-tag></div></div>',
  },
  {
    name: 'Counts, a stage that stands out, and one to press',
    html: '<div class="cf-cluster"><cf-tag count="47" counts="open findings" size="small"></cf-tag><cf-tag count="1204" max="999" counts="failed jobs" tone="error" size="small" solid></cf-tag><cf-tag tone="brand" solid label="Beta"></cf-tag><cf-tag label="Due in March" color="blue-20" icon-name="calendar" clickable></cf-tag></div>',
  },
];
