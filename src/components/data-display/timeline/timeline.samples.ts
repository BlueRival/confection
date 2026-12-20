import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'History of a request, newest first',
    tag: 'cf-timeline',
    settings: {},
    html: `<cf-timeline-event heading="Account opens" time="November 6, 2026" datetime="2026-11-06" status="upcoming"></cf-timeline-event>
<cf-timeline-event heading="Request approved" time="November 3, 2026" datetime="2026-11-03" status="success">Dana Ortiz approved the request. <a href="#decision">Read the decision</a></cf-timeline-event>
<cf-timeline-event heading="More information asked for" time="October 31, 2026" datetime="2026-10-31" status="warning">The team asked for the name of the billing contact.</cf-timeline-event>
<cf-timeline-event heading="Request sent" time="October 30, 2026" datetime="2026-10-30"></cf-timeline-event>`,
  },
  {
    name: 'One day of an outage, from a list of events',
    tag: 'cf-timeline',
    settings: {
      headingLevel: 4,
      events: [
        {
          time: '9:12 a.m.',
          datetime: '2026-10-30T09:12',
          heading: 'Sign-in stopped working',
          status: 'error',
          detail: 'People who were already signed in were not affected.',
        },
        { time: '9:20 a.m.', datetime: '2026-10-30T09:20', heading: 'Cause found', status: 'info', detail: 'A certificate had expired.' },
        { time: '9:41 a.m.', datetime: '2026-10-30T09:41', heading: 'Sign-in works again', status: 'success' },
      ],
    },
    html: '',
  },
  {
    name: 'Events with no time',
    tag: 'cf-timeline',
    settings: { events: [{ heading: 'Draft' }, { heading: 'Review' }, { heading: 'Published', status: 'upcoming' }] },
    html: '',
  },
];
