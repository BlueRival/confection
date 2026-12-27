import type { Sample } from '../../../../spec-support/sample.ts';

const YEAR = `<cf-timeline-event heading="Plan approved" time="January" datetime="2026-01" status="success">The board agreed to the budget.</cf-timeline-event>
<cf-timeline-event heading="Building starts" time="March" datetime="2026-03">Two crews work on the site.</cf-timeline-event>
<cf-timeline-event heading="Roof finished" time="August" datetime="2026-08">The work inside no longer waits for dry weather.</cf-timeline-event>
<cf-timeline-event heading="Doors open" time="November" datetime="2026-11" status="upcoming"></cf-timeline-event>`;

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
    name: 'One day of an outage, on changing sides, from a list of events',
    tag: 'cf-timeline',
    settings: {
      headingLevel: 4,
      alternate: true,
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
    name: 'Horizontal: the text on one side, then on changing sides',
    html: `<div class="cf-stack cf-stack--loose"><cf-timeline orientation="horizontal">${YEAR}</cf-timeline><cf-timeline orientation="horizontal" alternate>${YEAR}</cf-timeline></div>`,
  },
];
