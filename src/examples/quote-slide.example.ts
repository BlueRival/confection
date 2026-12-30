import type { Example } from '../../spec-support/sample.ts';
import { footer } from './slide.ts';

export const example: Example = {
  title: 'Quote slide',
  group: 'Slides',
  description:
    'One statement in large type: the message of the talk, or the words of a person. It is a `slide-frame` with a centered header that holds a title in the display size, or a `pull-quote`.',
  samples: [
    {
      name: 'The message of the talk',
      html: `<section class="cf-slide-frame" aria-labelledby="quote-message">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <h2 class="cf-slide-frame__title cf-slide-frame__title--display-md" id="quote-message">Every workload runs inside the same guardrails</h2>
  </header>
  ${footer(8)}
</section>`,
    },
    {
      name: 'The words of a person',
      html: `<section class="cf-slide-frame" aria-label="What the records team says">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <cf-pull-quote name="Dana Whitfield" detail="Operations lead">The first cutover took one weekend, and no customer noticed.</cf-pull-quote>
  </header>
  ${footer(9)}
</section>`,
    },
  ],
};
