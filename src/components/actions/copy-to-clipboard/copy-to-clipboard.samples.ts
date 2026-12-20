import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Button that copies a value',
    tag: 'cf-copy-to-clipboard',
    settings: { value: 'records-storefront-prod', label: 'Copy project ID' },
    html: '',
  },
  {
    name: 'Icon only, inline, small',
    tag: 'cf-copy-to-clipboard',
    settings: { value: '01F867-99257B-001217', label: 'Copy billing account ID', iconOnly: true, inline: true, size: 'sm' },
    html: '',
  },
  {
    name: 'After a copy, with the command as content',
    tag: 'cf-copy-to-clipboard',
    settings: { label: 'Copy command', variant: 'tertiary', state: 'copied', duration: 86400000 },
    html: 'cloud config set project records-prod',
  },
];
