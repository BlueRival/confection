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
        detail: '3 projects',
        icon: 'folder-open',
        children: [
          { id: 'storefront-prod', label: 'storefront-prod', icon: 'document' },
          { id: 'storefront-test', label: 'storefront-test', icon: 'document' },
        ],
      },
      {
        id: 'data',
        label: 'Data team',
        detail: '2 projects',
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

export const samples: readonly Sample[] = [
  { name: 'Collapsed', tag: 'cf-tree-view', settings: { nodes: NODES, label: 'Organization' }, html: '' },
  {
    name: 'Branches open, one selected',
    tag: 'cf-tree-view',
    settings: { nodes: NODES, expanded: ['org', 'records', 'data'], selected: 'storefront-prod', label: 'Organization' },
    html: '',
  },
  {
    name: 'All open',
    tag: 'cf-tree-view',
    settings: { nodes: NODES, expanded: ['org', 'records', 'data', 'finance'], selected: 'finance', label: 'Projects by team' },
    html: '',
  },
];
