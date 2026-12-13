import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Notes with heading',
    html: '<div class="bx-speaker-notes-style"><p class="bx-speaker-notes-style__heading">Speaker notes</p><p class="bx-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div>',
  },
  {
    name: 'Large notes',
    html: '<div class="bx-speaker-notes-style bx-speaker-notes-style--large"><p class="bx-speaker-notes-style__heading">Speaker notes</p><p class="bx-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div>',
  },
  {
    name: 'Notes beside their slide',
    html: '<div class="bx-grid bx-grid--cols-2"><div><section class="bx-slide-title bx-slide-title--preview"><div class="bx-slide-title__heading"><p class="bx-slide-title__eyebrow">Cost</p><h2 class="bx-slide-title__title">Cloud spend fell 8 percent in October</h2></div><div class="bx-slide-title__body"></div></section></div><div><div class="bx-speaker-notes-style"><p class="bx-speaker-notes-style__heading">Notes for slide 4</p><p class="bx-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="bx-speaker-notes-style__paragraph"><span class="bx-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div></div></div>',
  },
];
