import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const suggestions: SampleValue[] = [
  { label: 'Budget 2026', type: 'Report', href: '#budget-2026', description: 'Yearly planning' },
  { label: 'Budget review', type: 'Meeting', href: '#budget-review' },
  { label: 'Storefront launch', type: 'Project', href: '#storefront' },
  { label: 'Records team', type: 'Team', href: '#records-team' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Search with suggestions open',
    tag: 'cf-global-search',
    settings: { suggestions, value: 'bud', open: true, showLabel: true, label: 'Search the portal' },
    html: '',
  },
  {
    name: 'Empty search with a placeholder',
    tag: 'cf-global-search',
    settings: { suggestions, placeholder: 'Search reports and projects', action: '#search', name: 'query' },
    html: '',
  },
  {
    name: 'Search that is not available',
    tag: 'cf-global-search',
    settings: { disabled: true, value: 'quarterly', label: 'Search', showLabel: true },
    html: '',
  },
];
