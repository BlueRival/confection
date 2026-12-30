import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Container with side padding',
    html: '<div class="cf-container"><cf-card variant="subtle"><p>Content inside the container stops at the maximum content width.</p></cf-card></div>',
  },
  {
    name: 'Narrow container for one card',
    html: '<div class="cf-container cf-container--narrow"><cf-card heading="Sign in"><p>A narrow container holds one card in the middle of the page.</p></cf-card></div>',
  },
  {
    name: 'Text container, and a flush one',
    html: '<div class="cf-stack"><div class="cf-container cf-container--text"><p class="cf-body-text">A text container holds a column to read or a form, at the width of a line of text.</p></div><div class="cf-container cf-container--flush"><cf-card variant="subtle"><p>A flush container has no side padding.</p></cf-card></div></div>',
  },
];
