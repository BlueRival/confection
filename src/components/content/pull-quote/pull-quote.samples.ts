import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'With name and role',
    tag: 'cf-pull-quote',
    settings: { name: 'Dana Whitfield', detail: 'Operations lead' },
    html: 'The move took one weekend and no customer noticed.',
  },
  { name: 'Centered', tag: 'cf-pull-quote', settings: { centered: true, name: 'Records team' }, html: 'Every project now has an owner.' },
  { name: 'Without attribution', tag: 'cf-pull-quote', html: 'Batch processing finishes 40 percent faster.' },
];
