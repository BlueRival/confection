import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [{ label: 'Workload' }, { label: 'Status' }, { label: 'Change' }, { label: 'Monthly cost', numeric: true }];
const ROWS: SampleValue = [
  ['storefront-prod', { text: 'Healthy', tone: 'success' }, { amount: '4.2%', direction: 'increase', sentiment: 'negative' }, '$12,480'],
  ['analytics-prod', { text: 'Degraded', tone: 'warning' }, { amount: '1.1%', direction: 'decrease', sentiment: 'positive' }, '$8,340'],
  ['billing-export', { text: 'Healthy', tone: 'success' }, { amount: '0%', direction: 'none' }, '$2,115'],
  ['audit-archive', { text: 'Failed', tone: 'error' }, { amount: '12%', direction: 'increase', sentiment: 'negative' }, '$960'],
];

export const samples: readonly Sample[] = [
  {
    name: 'Status pills, changes and a subtotal',
    tag: 'cf-table',
    settings: {
      caption: 'Cost by workload',
      captionNote: 'Monthly costs in US dollars, November 2026',
      columns: COLUMNS,
      rows: ROWS,
      totalsLabel: 'Subtotal, 4 workloads',
      totals: ['', '', '$23,895'],
      subtotal: true,
    },
    html: '',
  },
  {
    name: 'Compact and striped with a total',
    tag: 'cf-table',
    settings: {
      caption: 'Cost by workload',
      columns: [{ label: 'Workload' }, { label: 'Owner' }, { label: 'Monthly cost', numeric: true }],
      rows: [
        ['storefront-prod', 'Records team', '$12,480'],
        ['analytics-prod', 'Data team', '$8,340'],
        ['billing-export', 'Finance team', '$2,115'],
        ['audit-archive', 'Security team', '$960'],
      ],
      totalsLabel: 'Total',
      totals: ['', '$23,895'],
      striped: true,
      compact: true,
    },
    html: '',
  },
  {
    name: 'Links, a slot cell, caption at the end',
    tag: 'cf-table',
    settings: {
      caption: 'Workloads',
      captionEnd: true,
      columns: [{ label: 'Workload' }, { label: 'Region' }, { label: 'Action' }],
      rows: [
        [{ text: 'storefront-prod', href: '#storefront-prod' }, 'us-east', { slot: 'action-storefront-prod' }],
        [{ text: 'analytics-prod', href: '#analytics-prod' }, 'eu-west', { slot: 'action-analytics-prod' }],
        [{ text: 'billing-export', href: '#billing-export' }, 'us-central', { slot: 'action-billing-export' }],
      ],
    },
    html: '<cf-button slot="action-storefront-prod" size="sm">Restart</cf-button><cf-button slot="action-analytics-prod" size="sm">Restart</cf-button><cf-button slot="action-billing-export" size="sm">Restart</cf-button>',
  },
];
