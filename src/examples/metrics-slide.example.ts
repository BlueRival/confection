import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const FIGURES = [
  ['Workloads in production', '47', 'increase', 'positive', '4'],
  ['Teams on the platform', '19', 'increase', 'positive', '2'],
  ['Monthly spend', '$412K', 'decrease', 'positive', '$38K'],
  ['Open critical findings', '4', 'decrease', 'positive', '9'],
  ['Days to close a finding', '12', 'increase', 'negative', '3 days'],
  ['Time without service', '0 min', 'none', 'neutral', ''],
] as const;

const figure = ([label, value, direction, sentiment, delta]: (typeof FIGURES)[number]): string =>
  `<cf-card variant="subtle"><cf-stat-block size="large" label="${label}" value="${value}" direction="${direction}" sentiment="${sentiment}" delta="${delta}" context="${delta ? 'from September' : 'No change from September'}"></cf-stat-block></cf-card>`;

export const example: Example = {
  title: 'Metrics slide',
  group: 'Slides',
  description:
    'The 3 to 6 figures of one period, under a title that says what they add up to. It is a `slide-frame` with a `grid` of cards, and each `card` holds a `stat-block`, which names the change and says whether it is good. A slide with one figure shows it alone, with `size="display"`.',
  samples: [
    {
      name: 'Six figures of a month',
      html: slide({
        id: 'metrics-six',
        title: 'Cloud use grew in October, and cost less',
        page: 4,
        body: `<div class="cf-grid cf-grid--tight cf-grid--cols-3">
  ${FIGURES.map(figure).join('\n  ')}
</div>`,
        source: 'Platform records, October 31, 2026',
      }),
    },
  ],
};
