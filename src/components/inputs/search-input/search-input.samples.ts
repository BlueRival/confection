import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Search projects', tag: 'cf-search-input', settings: { label: 'Search projects' }, html: '' },
  {
    name: 'With text and clear button',
    tag: 'cf-search-input',
    settings: { label: 'Search projects', value: 'storefront-prod', hint: 'Search by project name, project id, or owner email address.' },
    html: '',
  },
  {
    name: 'Small with hidden label',
    tag: 'cf-search-input',
    settings: { label: 'Filter the table', size: 'sm', hideLabel: true, placeholder: 'Search by name or id' },
    html: '',
  },
];
