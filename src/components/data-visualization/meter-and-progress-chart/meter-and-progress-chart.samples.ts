import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Spend against budget',
    tag: 'cf-meter-and-progress-chart',
    settings: {
      label: 'Spend against budget',
      format: 'currency',
      categoryLabel: 'Project',
      valueLabel: 'Spend to date, 2026',
      data: [
        { label: 'Records team', value: 574000, target: 620000 },
        { label: 'Orders', value: 431000, target: 480000 },
        { label: 'Storefront', value: 698000, target: 700000 },
        { label: 'Booking', value: 318000, target: 340000 },
        { label: 'Platform', value: 281000, target: 260000 },
      ],
      summary: 'Platform is over its budget. Storefront is within $2,000 of its budget.',
    },
    html: '',
  },
  {
    name: 'Controls in place, color 3',
    tag: 'cf-meter-and-progress-chart',
    settings: {
      label: 'Controls in place',
      format: 'percent',
      color: 3,
      max: 100,
      categoryLabel: 'Control family',
      valueLabel: 'Controls in place',
      data: [
        { label: 'Access control', value: 94, target: 95 },
        { label: 'Audit and logging', value: 88, target: 95 },
        { label: 'Configuration management', value: 71, target: 90 },
        { label: 'Incident response', value: 100, target: 100 },
      ],
      summary: 'Configuration management is 19 points below its target.',
    },
    html: '',
  },
  {
    name: 'One measure, small',
    tag: 'cf-meter-and-progress-chart',
    settings: {
      label: 'Migration progress',
      format: 'percent',
      size: 'sm',
      max: 100,
      categoryLabel: 'Measure',
      valueLabel: 'Migrated',
      data: [{ label: 'Applications moved to the cloud', value: 62, target: 75 }],
      summary: '62% of applications are moved. The target is 75%.',
    },
    html: '',
  },
];
