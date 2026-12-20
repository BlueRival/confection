import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Empty, required',
    tag: 'cf-date-time-picker',
    settings: {
      label: 'Maintenance window start',
      hint: 'Choose a time when few people use the system.',
      required: true,
      today: '2026-10-14',
      zone: 'UTC',
    },
    html: '',
  },
  {
    name: 'With a value',
    tag: 'cf-date-time-picker',
    settings: {
      label: 'Appointment',
      dateLabel: 'Appointment date',
      timeLabel: 'Appointment time',
      value: '2026-10-30T09:30',
      min: '2026-10-15T08:00',
      max: '2026-12-18T17:00',
      step: 15,
      today: '2026-10-14',
    },
    html: '',
  },
  {
    name: 'With an error',
    tag: 'cf-date-time-picker',
    settings: { label: 'Report run', value: '2026-10-12T22:00', error: 'Choose a date and time in the future', today: '2026-10-14' },
    html: '',
  },
];
