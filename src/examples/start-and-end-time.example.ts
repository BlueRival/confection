import type { Example } from '../../spec-support/sample.ts';

const pickers = (start: string, end: string): string =>
  `<cf-time-picker slot="row" name="start" label="From" min="08:00" max="18:00" step="15"${start}></cf-time-picker><cf-time-picker slot="row" name="end" label="Until" max="18:00" step="15"${end}></cf-time-picker>`;

export const example: Example = {
  title: 'Start and end time',
  group: 'Forms',
  description:
    'A start and an end time on one day, such as opening hours or a room booking. It is a `fieldset` with two `time-picker` elements in its `row` slot. When the start changes, the page sets `min` of the end picker to it, so the list of end times begins at the start. A problem of the two together, such as a window that is too short, is the `error` of the fieldset. A range of days is a `date-range-picker`.',
  samples: [
    {
      name: 'Empty, required',
      tag: 'cf-fieldset',
      settings: { legend: 'Support hours', hint: 'The hours when someone answers the phone.' },
      html: pickers(' required', ' min="08:00" required'),
    },
    {
      name: 'With a start and an end',
      tag: 'cf-fieldset',
      settings: { legend: 'Room booking' },
      html: pickers(' value="09:30"', ' min="09:30" value="11:00"'),
    },
    {
      name: 'With an error of the two together',
      tag: 'cf-fieldset',
      settings: { legend: 'Delivery window', error: 'Choose a window of at least 2 hours' },
      html: pickers(' value="13:00"', ' min="13:00" value="13:30"'),
    },
  ],
};
