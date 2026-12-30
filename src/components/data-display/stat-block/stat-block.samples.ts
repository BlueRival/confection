import type { Sample } from '../../../../spec-support/sample.ts';

const CHART =
  '<svg slot="chart" viewBox="0 0 160 32" role="img" aria-label="Spend rose through October"><path d="M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6" style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke"></path></svg>';

export const samples: readonly Sample[] = [
  {
    name: 'A rise that is bad, with a trend chart and a link to the report',
    tag: 'cf-stat-block',
    settings: {
      label: 'Monthly spend',
      value: '$41,200',
      direction: 'increase',
      sentiment: 'negative',
      delta: '4.2%',
      context: 'vs last month',
      href: '#spend',
      linkText: 'View the cost report',
    },
    html: CHART,
  },
  {
    name: 'Large, centered, with a unit and a good fall',
    tag: 'cf-stat-block',
    settings: {
      label: 'Time to answer',
      value: '3.4',
      unit: 'hours',
      size: 'large',
      centered: true,
      direction: 'decrease',
      sentiment: 'positive',
      delta: '0.8',
      context: 'vs last month',
    },
    html: '',
  },
  {
    name: 'The one figure of a slide, on the brand color',
    html: '<div class="cf-band cf-band--brand cf-band--tight"><div class="cf-container"><cf-stat-block size="display" variant="on-brand" label="Average days to close a finding" value="12" direction="increase" sentiment="negative" delta="Up 3 days" context="from September"></cf-stat-block></div></div>',
  },
];
