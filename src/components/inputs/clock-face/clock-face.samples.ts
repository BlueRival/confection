import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'With a time', tag: 'cf-clock-face', settings: { label: 'Start time', value: '14:30' }, html: '' },
  {
    name: 'Empty, with an earliest and a latest time',
    tag: 'cf-clock-face',
    settings: { label: 'Visit time', min: '08:30', max: '17:00', step: 15 },
    html: '',
  },
  { name: 'No border', tag: 'cf-clock-face', settings: { label: 'Reminder', value: '07:00', plain: true }, html: '' },
];
