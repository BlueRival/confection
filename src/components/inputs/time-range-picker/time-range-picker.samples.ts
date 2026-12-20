import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Empty, required',
    tag: 'cf-time-range-picker',
    settings: { label: 'Support hours', hint: 'The hours when someone answers the phone.', required: true, zone: 'UTC' },
    html: '',
  },
  {
    name: 'With a start and an end',
    tag: 'cf-time-range-picker',
    settings: { label: 'Room booking', startLabel: 'From', endLabel: 'Until', start: '09:30', end: '11:00', min: '08:00', max: '18:00', step: 15 },
    html: '',
  },
  {
    name: 'With an error',
    tag: 'cf-time-range-picker',
    settings: { label: 'Delivery window', start: '13:00', end: '13:30', error: 'Choose a window of at least 2 hours' },
    html: '',
  },
];
