import type { Sample } from '../../../../spec-support/sample.ts';

const item = (text: string, href: string, extra = ''): string => `<bx-link-list-item href="${href}"${extra}>${text}</bx-link-list-item>`;

export const samples: readonly Sample[] = [
  { name: 'With descriptions', tag: 'bx-link-list', settings: { heading: 'Related pages' }, html: item('Migration plan', '#plan', ' description="Every step and its owner"') + item('Budget alerts', '#budget', ' description="How alerts are sent"') },
  { name: 'Compact, as a setting', tag: 'bx-link-list', settings: { heading: 'Quick links', compact: true, headingLevel: 3, links: [{ text: 'Status', href: '#status' }, { text: 'Billing', href: '#billing' }] }, html: '' },
  { name: 'With an external link', tag: 'bx-link-list', settings: { heading: 'Further reading' }, html: item('Review agenda', '#agenda') + item('Provider documentation', '#provider', ' external description="Opens another site"') },
];
