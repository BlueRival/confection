import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Linked reference with icon',
    tag: 'cf-source-reference-line',
    settings: { icon: true, label: 'Source:', reference: 'POL-001, requirement 4.2, Logging and monitoring', href: '#policy' },
    html: '',
  },
  {
    name: 'Ruled above',
    tag: 'cf-source-reference-line',
    settings: { ruled: true, icon: true, label: 'Rule:', reference: 'POL-001, requirement 4.2, Logging and monitoring', href: '#policy' },
    html: '',
  },
  { name: 'Plain text', tag: 'cf-source-reference-line', settings: { label: 'Source:', reference: 'Monitoring report, October 2026' }, html: '' },
];
