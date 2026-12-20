import type { Sample } from '../../../../spec-support/sample.ts';

const leaves = (items: [string, number][]): { label: string; value: number }[] => items.map(([label, value]) => ({ label, value }));
const TEAMS: Record<string, [string, number][]> = {
  Storefront: [
    ['Virtual machines', 31200],
    ['Analytics', 22400],
    ['Object storage', 11800],
    ['Databases', 5600],
    ['Networking', 2900],
  ],
  'Records team': [
    ['Virtual machines', 24100],
    ['Databases', 14300],
    ['Analytics', 9700],
    ['Containers', 6200],
    ['Object storage', 3900],
  ],
  Booking: [
    ['Containers', 12400],
    ['Object storage', 9800],
    ['Analytics', 7100],
    ['Virtual machines', 4200],
  ],
  Billing: [
    ['Virtual machines', 10300],
    ['Databases', 6100],
    ['Networking', 3200],
    ['Analytics', 2400],
  ],
  Platform: [
    ['Networking', 7800],
    ['Logging', 5400],
    ['Virtual machines', 3900],
    ['Security tools', 2700],
  ],
};
const groups = (source: Record<string, [string, number][]>): { label: string; children: { label: string; value: number }[] }[] =>
  Object.entries(source).map(([label, items]) => ({ label, children: leaves(items) }));
const MORE = {
  ...TEAMS,
  Search: [
    ['Analytics', 5200],
    ['Object storage', 3100],
    ['Virtual machines', 2100],
  ],
  Mobile: [
    ['Virtual machines', 4100],
    ['Databases', 2300],
  ],
  Support: [
    ['Object storage', 3600],
    ['Analytics', 1800],
  ],
  Docs: [
    ['Containers', 2900],
    ['Object storage', 1200],
  ],
  Labs: [
    ['Analytics', 1500],
    ['Virtual machines', 900],
  ],
} as Record<string, [string, number][]>;

export const samples: readonly Sample[] = [
  {
    name: 'Spend by team and service',
    tag: 'cf-treemap',
    settings: {
      label: 'Spend by team and service, October 2026',
      format: 'currency',
      itemLabel: 'Team and service',
      valueLabel: 'Spend',
      data: groups(TEAMS),
      summary: 'Storefront spent $73,900 of the $207,400 total.',
    },
    html: '',
  },
  {
    name: 'Ten teams, the smallest combined as Other',
    tag: 'cf-treemap',
    settings: {
      label: 'Spend by team and service, October 2026',
      format: 'currency',
      size: 'lg',
      itemLabel: 'Team and service',
      valueLabel: 'Spend',
      data: groups(MORE),
      summary: 'The 7 largest teams are shown by name. The smallest are combined as Other.',
    },
    html: '',
  },
  {
    name: 'Spend by service, small',
    tag: 'cf-treemap',
    settings: {
      label: 'Spend by service, October 2026',
      format: 'currency',
      size: 'sm',
      itemLabel: 'Service',
      valueLabel: 'Spend',
      data: leaves([
        ['Virtual machines', 73700],
        ['Analytics', 41600],
        ['Databases', 26000],
        ['Object storage', 25500],
        ['Containers', 18600],
        ['Networking', 13900],
        ['Logging', 5400],
        ['Security tools', 2700],
      ]),
      summary: 'Virtual machines was 35.5% of all spend in October 2026.',
    },
    html: '',
  },
];
