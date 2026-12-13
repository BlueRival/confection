import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Notes with heading',
    html: '<div class="cf-speaker-notes-style"><p class="cf-speaker-notes-style__heading">Speaker notes</p><p class="cf-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div>',
  },
  {
    name: 'Large notes',
    html: '<div class="cf-speaker-notes-style cf-speaker-notes-style--large"><p class="cf-speaker-notes-style__heading">Speaker notes</p><p class="cf-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div>',
  },
  {
    name: 'Notes beside their slide',
    html: '<div class="cf-grid cf-grid--cols-2"><div><section class="cf-slide-title cf-slide-title--preview"><div class="cf-slide-title__heading"><p class="cf-slide-title__eyebrow">Cost</p><h2 class="cf-slide-title__title">Cloud spend fell 8 percent in October</h2></div><div class="cf-slide-title__body"></div></section></div><div><div class="cf-speaker-notes-style"><p class="cf-speaker-notes-style__heading">Notes for slide 4</p><p class="cf-speaker-notes-style__paragraph">State the title first: cloud spend fell 8 percent in October. Spend was $412K, down from $450K in September.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Pause</span>The drop comes from the records team moving its batch jobs to a managed pipeline, which finished 40 percent faster at lower cost.</p><p class="cf-speaker-notes-style__paragraph"><span class="cf-speaker-notes-style__cue">Next slide</span>Open critical findings, which fell from 13 to 4.</p></div></div></div>',
  },
];
