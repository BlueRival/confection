import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const NOTES = `<section class="cf-stack" aria-label="Speaker notes">
  <p class="cf-eyebrow-label">Speaker notes</p>
  <p class="cf-body-text">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p>
  <p class="cf-body-text"><strong>Pause.</strong> The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p>
  <p class="cf-body-text"><strong>Next slide.</strong> Open critical findings, which fell from 13 to 4.</p>
</section>`;

export const example: Example = {
  title: 'Speaker notes',
  group: 'Slides',
  description:
    'What the speaker says with a slide, for the printed handout and the rehearsal. The notes are a `stack` of `body-text` paragraphs under an `eyebrow-label`, and a cue such as "Pause" or "Next slide" is bold at the start of its paragraph. Beside a slide they stand in a `grid` with a side column. The audience does not see the notes.',
  samples: [
    { name: 'The notes alone', html: NOTES },
    {
      name: 'The notes beside their slide',
      html: `<div class="cf-grid cf-grid--side-end">
  ${slide({ id: 'notes-spend', eyebrow: 'Cost', title: 'Cloud spend fell 8 percent in October', page: 4, body: '<cf-stat-block value="$412K" label="Spend in October" delta="8 percent" direction="down" sentiment="positive" context="from September"></cf-stat-block>' })}
  ${NOTES}
</div>`,
    },
  ],
};
