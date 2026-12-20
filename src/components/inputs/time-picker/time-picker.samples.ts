import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Maintenance window start',
    tag: 'cf-time-picker',
    settings: { label: 'Maintenance window start time', hint: 'Choose a time when few people use the system.', value: '22:00', required: true },
    html: '',
  },
  {
    name: 'Business hours, open',
    tag: 'cf-time-picker',
    settings: {
      label: 'Appointment time',
      hint: 'Offices are open 8 a.m. to 5 p.m.',
      step: 15,
      min: '08:00',
      max: '17:00',
      value: '09:15',
      open: true,
    },
    html: '',
  },
  {
    name: 'With a time zone',
    tag: 'cf-time-picker',
    settings: { label: 'Backup time', zone: 'CET', zoneName: 'Central European Time', value: '02:30', open: true },
    html: '',
  },
];
