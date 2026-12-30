import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const NODES: SampleValue = [
  {
    id: 'org',
    label: 'Example organization',
    icon: 'folder-open',
    children: [
      {
        id: 'records',
        label: 'Records team',
        detail: '2 projects',
        icon: 'folder-open',
        children: [
          { id: 'storefront-prod', label: 'storefront-prod', icon: 'document' },
          { id: 'storefront-test', label: 'storefront-test', icon: 'document' },
        ],
      },
      {
        id: 'data',
        label: 'Data team',
        detail: '1 project',
        icon: 'folder-open',
        children: [{ id: 'analytics-prod', label: 'analytics-prod', icon: 'document' }],
      },
      {
        id: 'finance',
        label: 'Finance team',
        detail: '1 project',
        icon: 'folder-open',
        children: [{ id: 'billing-export', label: 'billing-export', icon: 'document' }],
      },
    ],
  },
];

// Labels alone: no node has a detail or an icon.
const PAGES: SampleValue = [
  {
    id: 'guide',
    label: 'Handbook',
    children: [
      { id: 'start', label: 'First week', children: [{ id: 'accounts', label: 'Accounts and access' }] },
      { id: 'travel', label: 'Travel' },
      { id: 'expenses', label: 'Expenses' },
    ],
  },
];

const FILES: SampleValue = [
  {
    id: 'shared',
    label: 'Shared drive',
    detail: ['4.2 GB', 'December 12'],
    icon: 'folder-open',
    children: [
      {
        id: 'contracts',
        label: 'Contracts',
        detail: ['24 MB', 'December 12'],
        icon: 'folder-open',
        children: [
          { id: 'lease', label: 'Office lease.pdf', detail: ['1.8 MB', 'October 3'], icon: 'document' },
          { id: 'supply', label: 'Supply agreement.pdf', detail: ['620 KB', 'December 12'], icon: 'document' },
        ],
      },
      { id: 'photos', label: 'Photos' },
      { id: 'notes', label: 'Notes.txt', detail: ['4 KB', 'March 28'], icon: 'document' },
    ],
  },
];

const shareButton = (id: string, name: string): string =>
  `<cf-button slot="${id}-end" show="icon" size="sm" variant="tertiary" icon-start="link" label="Copy the link to ${name}"></cf-button>`;

export const samples: readonly Sample[] = [
  {
    name: 'Branches open, one selected',
    tag: 'cf-tree-view',
    settings: { nodes: NODES, expanded: ['org', 'records', 'data'], selected: 'storefront-prod', label: 'Organization' },
    html: '',
  },
  {
    name: 'Files with sizes, dates and buttons, one of them on its way',
    tag: 'cf-tree-view',
    settings: { nodes: FILES, expanded: ['shared', 'contracts'], label: 'Shared drive' },
    html: `<cf-progress-bar slot="photos" size="sm" label="Uploading Photos" value="64" value-text="64%"></cf-progress-bar>
  ${shareButton('lease', 'Office lease.pdf')}
  ${shareButton('supply', 'Supply agreement.pdf')}
  ${shareButton('notes', 'Notes.txt')}`,
  },
  {
    name: 'Labels alone',
    tag: 'cf-tree-view',
    settings: { nodes: PAGES, expanded: ['guide', 'start'], selected: 'travel', label: 'Handbook' },
    html: '',
  },
];
