import type { Example } from '../../spec-support/sample.ts';
import { pairSample } from './field-pair.ts';

const pickers = (date: string, time: string): string =>
  `<cf-date-picker slot="row" name="date" label="Date" today="2026-10-14" min="2026-10-15" max="2026-12-18"${date}></cf-date-picker><cf-time-picker slot="row" name="time" label="Time" step="15" zone="UTC"${time}></cf-time-picker>`;

export const example: Example = {
  title: 'Date and time',
  group: 'Forms',
  description:
    'One moment, such as the start of a maintenance window, asked as a date and a time. It is a `fieldset` with a `date-picker` and a `time-picker` in its `row` slot: the legend is the question, and each picker has its own short label. The page joins the two values into one, such as `2026-10-30T09:30`. A problem of one picker shows at that picker. A problem of the two together, such as a moment in the past, is the `error` of the fieldset. On the first and the last day the page sets `min` and `max` of the time picker to the limits of that day.',
  samples: [
    pairSample({
      name: 'Empty, required',
      legend: 'Maintenance window start',
      hint: 'Choose a time when few people use the system.',
      html: pickers(' required', ' required'),
    }),
    pairSample({ name: 'With a date and a time', legend: 'Appointment', html: pickers(' value="2026-10-30"', ' value="09:30"') }),
    pairSample({
      name: 'With an error of the two together',
      legend: 'Report run',
      error: 'Choose a date and time at least 1 hour from now',
      html: pickers(' value="2026-10-15"', ' value="00:15"'),
    }),
  ],
};
