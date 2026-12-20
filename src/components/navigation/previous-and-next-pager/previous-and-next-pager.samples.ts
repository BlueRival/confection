import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Previous and next pages',
    tag: 'cf-previous-and-next-pager',
    settings: { previous: 'Getting started', previousHref: '#getting-started', next: 'Configuration', nextHref: '#configuration' },
    html: '',
  },
  {
    name: 'First page with only a next link',
    tag: 'cf-previous-and-next-pager',
    settings: { next: 'Installation', nextHref: '#installation', label: 'Guide pages' },
    html: '',
  },
  {
    name: 'Last page with only a previous link',
    tag: 'cf-previous-and-next-pager',
    settings: { previous: 'Troubleshooting', previousHref: '#troubleshooting' },
    html: '',
  },
];
