import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Label', tag: 'cf-draft-marker', settings: { variant: 'label', label: 'Draft', detail: 'Version 0.3, October 30, 2026' }, html: '' },
  {
    name: 'Banner',
    tag: 'cf-draft-marker',
    settings: { variant: 'banner', label: 'Draft', detail: 'Not approved. Do not share outside the team.' },
    html: '',
  },
  { name: 'Large', tag: 'cf-draft-marker', settings: { variant: 'lg', label: 'Draft', detail: 'Version 0.3' }, html: '' },
];
