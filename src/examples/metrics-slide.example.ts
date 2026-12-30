import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const FIGURES = [
  ['Workloads in production', '47', 'up', 'better', 'Up 4 from September'],
  ['Teams on the platform', '19', 'up', 'better', 'Up 2 from September'],
  ['Monthly spend', '$412K', 'down', 'better', 'Down $38K'],
  ['Open critical findings', '4', 'down', 'better', 'Down 9 from September'],
  ['Days to close a finding', '12', 'up', 'worse', 'Up 3 from September'],
  ['Time without service', '0 min', 'flat', '', 'No change'],
] as const;

const figure = ([label, value, direction, quality, change]: (typeof FIGURES)[number]): string => {
  const block = 'cf-big-number-block__comparison';
  const classes = `${block} ${block}--${direction}${quality ? ` ${block}--${quality}` : ''}`;
  return `<cf-card variant="subtle">
    <div class="cf-big-number-block cf-big-number-block--compact">
      <p class="cf-big-number-block__label">${label}</p>
      <p class="cf-big-number-block__value">${value}</p>
      <p class="${classes}">${change}</p>
    </div>
  </cf-card>`;
};

export const example: Example = {
  title: 'Metrics slide',
  group: 'Slides',
  description:
    'The 3 to 6 figures of one period, under a title that says what they add up to. It is a `slide-frame` with a `grid` of cards, and each `card` holds a `big-number-block`, which names the change and says whether it is good.',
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
