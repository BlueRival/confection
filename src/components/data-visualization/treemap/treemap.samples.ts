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

type Folder = { label: string; value: number } | { label: string; children: Folder[] };
const file = (label: string, value: number): Folder => ({ label, value });
const folder = (label: string, ...children: Folder[]): Folder => ({ label, children });
// Folders in folders, down to the sixth level: Projects, Harbor site, Media, Photos, 2026, October.
const DISK: Folder[] = [
  folder(
    'Projects',
    folder(
      'Harbor site',
      folder(
        'Media',
        folder(
          'Photos',
          folder(
            '2026',
            folder('October', file('Pier at dawn', 2.4), file('Crew', 1.8), file('Cranes', 1.1)),
            folder('September', file('Launch day', 3.2)),
          ),
          folder('2025', file('Winter', 2.9), file('Summer', 2.2)),
        ),
        folder('Videos', file('Tour', 9.6), file('Interviews', 6.3)),
      ),
      folder('Source', file('Pages', 1.9), file('Styles', 0.8)),
    ),
    folder('Route planner', file('Map data', 11.4), file('Source', 2.6)),
  ),
  folder('Mail', file('Archive', 8.7), file('Inbox', 3.1)),
  folder('Music', file('Concerts', 7.4), file('Podcasts', 4.8)),
  folder('Backups', file('Phone', 10.2), file('Tablet', 5.5)),
  folder('Applications', file('Editors', 6.1), file('Games', 4.4)),
  folder('Documents', file('Contracts', 2.7), file('Reports', 2.1)),
  folder('Downloads', file('Installers', 3.6), file('Books', 0.9)),
  folder('Fonts', file('Serif', 0.7), file('Sans', 0.6)),
  folder('Notes', file('Meetings', 0.5), file('Ideas', 0.3)),
];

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
    name: 'Folders on a disk, six levels deep',
    tag: 'cf-treemap',
    settings: {
      label: 'Space on the disk by folder',
      unit: 'GB',
      size: 'lg',
      itemLabel: 'Folder',
      valueLabel: 'Size',
      data: DISK,
      summary: 'Projects takes 46.2 GB. The smallest folders are combined as Other.',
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
