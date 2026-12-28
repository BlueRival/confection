// The first screen: how the day is going.
import { count, hubs, onTimeShare, total, volume } from './data.js';
import { chartCard, el, grid } from './dom.js';

const keyFigures = () =>
  el('cf-metric-strip', {
    period: 'Today, November 20, 2026, compared with last Friday',
    items: [
      { label: 'Parcels today', value: count(total), delta: '4.1%', direction: 'increase', sentiment: 'positive', context: 'vs last Friday' },
      {
        label: 'On time',
        value: onTimeShare,
        unit: '%',
        delta: '0.8 points',
        direction: 'decrease',
        sentiment: 'negative',
        context: 'vs last Friday',
      },
      { label: 'Vehicles on the road', value: '3,412', delta: '126', direction: 'increase', sentiment: 'positive', context: 'vs last Friday' },
      { label: 'Open exceptions', value: '184', delta: '37', direction: 'increase', sentiment: 'negative', context: 'vs last Friday' },
    ],
  });

const volumeCard = () =>
  chartCard(
    {
      eyebrow: 'Last 30 days',
      heading: 'Parcels delivered against the plan',
      takeaway: 'Volume grows toward the holidays, and deliveries keep up with the plan.',
      asOf: '9:40 a.m. on November 20, 2026',
      source: 'Hub scanners',
    },
    el('cf-line-chart', {
      label: 'Parcels delivered and planned, last 30 days',
      series: [
        { key: 'delivered', label: 'Delivered' },
        { key: 'planned', label: 'Planned' },
      ],
      data: volume,
      annotations: [{ date: '2026-11-11', series: 'delivered', text: 'Holiday' }],
      summary: 'Deliveries stay within 5 percent of the plan on every day.',
    }),
  );

const statusCard = () =>
  chartCard(
    { eyebrow: 'Now', heading: 'Where the parcels are', takeaway: 'More than half of the parcels of today are on the road.' },
    el('cf-pie-chart', {
      donut: true,
      label: 'Parcels by status',
      centerLabel: 'Parcels',
      categoryLabel: 'Status',
      valueLabel: 'Parcels',
      data: [
        { label: 'In transit', value: 468000 },
        { label: 'Out for delivery', value: 271000 },
        { label: 'Delivered', value: 274000 },
        { label: 'Delayed', value: 42000 },
      ],
      summary: 'In transit is the largest group.',
    }),
  );

const activity = () =>
  el(
    'cf-card',
    { heading: 'What happened today', headingLevel: 2 },
    el(
      'cf-timeline',
      { headingLevel: 3 },
      ...[
        ['Snow closes Interstate 70 west of Denver', '9:31 a.m.', 'warning', 'Traffic control moved 42 trucks to the southern route.'],
        ['Chicago opened a second sorting line', '8:50 a.m.', 'success', 'The line adds 9,000 parcels an hour.'],
        ['Morning departures finished', '7:15 a.m.', 'success', '3,412 vehicles left the hubs.'],
      ].map(([heading, time, status, words]) => el('cf-timeline-event', { heading, time, status }, words)),
    ),
  );

const hubLoad = () =>
  el(
    'cf-card',
    { heading: 'Hubs by load', headingLevel: 2 },
    el('cf-ranked-bar-list', {
      label: 'Hubs by load',
      items: hubs.map(({ name, load }) => ({ label: name, value: `${String(load)}%`, percent: load })),
    }),
    el('cf-link', { href: '#monitoring' }, 'See the hubs live'),
  );

export const overview = () => [
  el('cf-page-header', { heading: 'Good morning, Dana', lead: 'Snow slows the Denver hub, and Chicago is busy. The other hubs run to plan.' }),
  el(
    'cf-alert-banner',
    { variant: 'warning', heading: 'Denver is close to its limit', dismissible: true },
    'The hub works at 97% of its capacity. Some parcels to Colorado, Utah and Wyoming arrive a day late. ',
    el('a', { slot: 'actions', href: '#monitoring' }, 'See the incident'),
  ),
  keyFigures(),
  grid('wide', volumeCard(), statusCard()),
  grid('halves', activity(), hubLoad()),
];
