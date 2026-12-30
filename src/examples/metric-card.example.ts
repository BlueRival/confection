import type { Example } from '../../spec-support/sample.ts';

const CHART =
  '<svg slot="chart" viewBox="0 0 160 32" role="img" aria-label="Monthly spend, May to October 2026, rose from $52,100 to $68,400"><path d="M0 26 L27 22 L53 24 L80 15 L107 17 L133 8 L160 6" style="fill: none; stroke: var(--cf-color-dataviz-categorical-1); stroke-width: 2; vector-effect: non-scaling-stroke"></path></svg>';

export const example: Example = {
  title: 'Metric card',
  group: 'Cards',
  description:
    'One headline figure in a card, with its change, a small trend and a link to its report. It is a `stat-block` inside a `card`: the chart goes in the `chart` slot of the stat block, and `link-text` names the report that `href` opens. The look of the card says how much the figure matters. A row of them is a `grid`. Figures that share one period and need no chart are a `metric-strip`.',
  samples: [
    {
      name: 'A rise that is bad, with a trend and a link',
      html: `<cf-card><cf-stat-block label="Spend this month" value="$68,400" delta="8.2%" direction="increase" sentiment="negative" context="compared with September" href="#cost-report" link-text="View the cost report">${CHART}</cf-stat-block></cf-card>`,
    },
    {
      name: 'Three figures in a row',
      html: `<div class="cf-grid cf-grid--cols-3">
  <cf-card variant="accent"><cf-stat-block label="Open findings" value="42" delta="11" direction="decrease" sentiment="positive" context="since last week"></cf-stat-block></cf-card>
  <cf-card><cf-stat-block label="Savings found" value="$18,200" delta="$4,100" direction="increase" sentiment="positive" context="compared with September"></cf-stat-block></cf-card>
  <cf-card variant="subtle"><cf-stat-block label="Active projects" value="214" context="as of October 31, 2026"></cf-stat-block></cf-card>
</div>`,
    },
  ],
};
