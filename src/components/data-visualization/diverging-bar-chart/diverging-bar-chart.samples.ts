import type { Sample } from '../../../../spec-support/sample.ts';

const spend = (rows: Array<[string, number]>) => rows.map(([label, value]) => ({ label, value }));

export const samples: readonly Sample[] = [
  {
    name: 'Spend change by project, percent',
    tag: 'cf-diverging-bar-chart',
    settings: {
      label: 'Change in cloud spend from October 2025, by project',
      format: 'percent',
      categoryLabel: 'Project',
      valueLabel: 'Change from October 2025',
      data: spend([
        ['Storefront', 18.4],
        ['Records team', 12.1],
        ['Platform', 6.3],
        ['Orders', 2.2],
        ['Booking', -3.8],
        ['Analytics', -9.6],
        ['Archive', -14.7],
      ]),
      summary: 'Storefront spend rose 18.4% from October 2025. Archive fell 14.7%, the largest decrease.',
    },
    html: '',
  },
  {
    name: 'Findings change, counts, large',
    tag: 'cf-diverging-bar-chart',
    settings: {
      label: 'Change in open findings since September, by project',
      format: 'number',
      size: 'lg',
      categoryLabel: 'Project',
      valueLabel: 'Change in open findings',
      data: spend([
        ['Records data lake', 24],
        ['Billing', 11],
        ['Storefront', 4],
        ['Identity', -7],
        ['Inventory management', -19],
        ['Document intake', -31],
      ]),
      summary: 'The records data lake gained 24 open findings. Document intake closed 31 more than it found.',
    },
    html: '',
  },
  {
    name: 'Eleven bars, small, in data order',
    tag: 'cf-diverging-bar-chart',
    settings: {
      label: 'Change in cloud spend from October 2025, by project',
      format: 'percent',
      size: 'sm',
      sort: 'none',
      categoryLabel: 'Project',
      valueLabel: 'Change from October 2025',
      data: spend([
        ['Storefront', 18.4],
        ['Records team', 12.1],
        ['Search', 9.8],
        ['Mobile', 5.6],
        ['Orders', 2.2],
        ['Support', -1.2],
        ['Booking', -3.8],
        ['Billing', -5.1],
        ['Reports', -6.4],
        ['Analytics', -9.6],
        ['Archive', -14.7],
      ]),
      summary: 'Spend rose in 5 of 11 projects. Storefront rose most, 18.4%, and Archive fell most, 14.7%.',
    },
    html: '',
  },
];
