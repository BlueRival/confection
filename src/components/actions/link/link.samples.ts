import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Link in a line of text', tag: 'bx-link', settings: { href: '#cost-report' }, html: 'Read the October cost report' },
  { name: 'Link with an arrow', tag: 'bx-link', settings: { href: '#findings', arrow: true, variant: 'standalone' }, html: 'View all findings' },
  { name: 'Link to another site', tag: 'bx-link', settings: { href: '#guide', external: true }, html: 'Open the security guide' },
];
