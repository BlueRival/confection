import type { Example } from '../../spec-support/sample.ts';
import { footer, frame, middle } from './slide.ts';

export const example: Example = {
  title: 'Quote slide',
  group: 'Slides',
  description:
    'One statement in large type: the message of the talk, or the words of a person. It is a slide with its text in the middle, which is a title in the display size, or a `pull-quote`.',
  samples: [
    {
      name: 'The message of the talk',
      html: frame(
        { name: 'aria-labelledby="quote-message"' },
        middle('<h2 class="cf-heading cf-heading--display-lg" id="quote-message">Every workload runs inside the same guardrails</h2>'),
        footer(8),
      ),
    },
    {
      name: 'The words of a person',
      html: frame(
        { name: 'aria-label="What the records team says"' },
        middle(
          '<cf-pull-quote name="Dana Whitfield" detail="Operations lead">The first cutover took one weekend, and no customer noticed.</cf-pull-quote>',
        ),
        footer(9),
      ),
    },
  ],
};
