import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const CARDS: SampleValue = [
  {
    id: 'c1',
    title: 'Billing export',
    description: 'Daily export of usage records to storage.',
    href: '#billing-export',
    eyebrow: 'Data',
    meta: 'Updated 2 days ago',
    status: { label: 'Active', tone: 'success' },
    updated: 20261208,
  },
  {
    id: 'c2',
    title: 'Network peering',
    description: 'Private link between two projects.',
    href: '#network-peering',
    eyebrow: 'Network',
    meta: 'Updated 9 days ago',
    status: { label: 'Pending', tone: 'warning' },
    updated: 20261201,
  },
  {
    id: 'c3',
    title: 'Service account keys',
    description: 'Keys that rotate every 90 days.',
    href: '#service-account-keys',
    eyebrow: 'Security',
    meta: 'Updated 1 month ago',
    status: { label: 'Expired', tone: 'error' },
    updated: 20261105,
  },
  {
    id: 'c4',
    title: 'Audit log sink',
    description: 'Sends audit events to the records team.',
    href: '#audit-log-sink',
    eyebrow: 'Security',
    meta: 'Updated 3 days ago',
    status: { label: 'Active', tone: 'success' },
    updated: 20261207,
  },
  {
    id: 'c5',
    title: 'Budget alerts',
    description: 'Email when spend passes 80 percent.',
    href: '#budget-alerts',
    eyebrow: 'Billing',
    meta: 'Updated 5 days ago',
    status: { label: 'Draft', tone: 'neutral' },
    updated: 20261205,
  },
];

const SORTS: SampleValue = [
  { value: 'title', label: 'Name', key: 'title', direction: 'ascending' },
  { value: 'updated', label: 'Last updated', key: 'updated', direction: 'descending' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Cards sorted by name',
    tag: 'cf-card-collection',
    settings: { cards: CARDS, sortOptions: SORTS, sort: 'title', noun: 'resources', nounSingular: 'resource', label: 'Project resources' },
    html: '',
  },
  {
    name: 'Newest first, server side sorting',
    tag: 'cf-card-collection',
    settings: {
      cards: CARDS,
      sortOptions: SORTS,
      sort: 'updated',
      noun: 'resources',
      nounSingular: 'resource',
      serverSide: true,
      label: 'Recent resources',
    },
    html: '',
  },
  {
    name: 'No cards',
    tag: 'cf-card-collection',
    settings: {
      cards: [],
      sortOptions: SORTS,
      sort: 'title',
      noun: 'resources',
      nounSingular: 'resource',
      emptyMessage: 'This project has no resources yet.',
      label: 'Project resources',
    },
    html: '',
  },
];
