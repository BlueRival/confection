import type { Sample } from '../../../../spec-support/sample.ts';

const PROJECTS = ['Records team', 'Orders', 'Storefront', 'Booking', 'Platform'];
const rows = (values: Array<Record<string, number>>) => PROJECTS.map((label, i) => ({ label, values: values.at(i) ?? {} }));

export const samples: readonly Sample[] = [
  {
    name: 'Budget and actual spend',
    tag: 'cf-grouped-bar-chart',
    settings: {
      label: 'Budget and actual spend',
      format: 'currency',
      categoryLabel: 'Project',
      series: [
        { key: 'budget', label: 'Budget' },
        { key: 'actual', label: 'Actual' },
      ],
      data: rows([
        { budget: 62000, actual: 58280 },
        { budget: 48000, actual: 43490 },
        { budget: 70000, actual: 73910 },
        { budget: 34000, actual: 29890 },
        { budget: 26000, actual: 24010 },
      ]),
      annotations: [{ label: 'Storefront', series: 'actual', text: 'Extra machines for the sale' }],
      summary: 'Storefront spent $3,910 over budget. The other 4 projects stayed under budget.',
    },
    html: '',
  },
  {
    name: 'Spend by service, 4 series, large',
    tag: 'cf-grouped-bar-chart',
    settings: {
      label: 'Spend by service',
      format: 'currency',
      size: 'lg',
      categoryLabel: 'Project',
      series: [
        { key: 'compute', label: 'Compute' },
        { key: 'storage', label: 'Storage' },
        { key: 'network', label: 'Networking' },
        { key: 'warehouse', label: 'Analytics' },
      ],
      data: rows([
        { compute: 31200, storage: 9800, network: 5100, warehouse: 12180 },
        { compute: 22400, storage: 8300, network: 4200, warehouse: 8590 },
        { compute: 38600, storage: 14700, network: 6900, warehouse: 13710 },
        { compute: 14100, storage: 6200, network: 3300, warehouse: 6290 },
        { compute: 11800, storage: 4400, network: 2800, warehouse: 5010 },
      ]),
      summary: 'Compute is the largest cost in every project.',
    },
    html: '',
  },
  {
    name: 'Open findings by quarter, small',
    tag: 'cf-grouped-bar-chart',
    settings: {
      label: 'Open findings by quarter',
      format: 'number',
      size: 'sm',
      categoryLabel: 'Severity',
      series: [
        { key: 'q1', label: 'Q1 2026' },
        { key: 'q2', label: 'Q2 2026' },
        { key: 'q3', label: 'Q3 2026' },
      ],
      data: [
        { label: 'Critical', values: { q1: 9, q2: 6, q3: 3 } },
        { label: 'High', values: { q1: 31, q2: 22, q3: 14 } },
        { label: 'Medium', values: { q1: 58, q2: 49, q3: 41 } },
        { label: 'Low', values: { q1: 72, q2: 70, q3: 67 } },
      ],
      references: [{ value: 50, label: 'Limit' }],
      summary: 'Critical and high findings fell every quarter, and stayed under the limit of 50.',
    },
    html: '',
  },
];
