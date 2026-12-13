import type { Sample } from '../../../../spec-support/sample.ts';

const key = (name: string): string => `<kbd class="bx-keyboard-key">${name}</kbd>`;

export const samples: readonly Sample[] = [
  { name: 'One key in a sentence', html: `<p class="bx-paragraph bx-body-text">Press ${key('Esc')} to close the dialog.</p>` },
  { name: 'Keys pressed together', html: `<p class="bx-paragraph bx-body-text">Press ${key('Ctrl')} + ${key('K')} to search every command, from any page. On a Mac, press ${key('Command')} + ${key('K')}.</p>` },
  { name: 'Arrow keys, with their names for a screen reader', html: `<p class="bx-paragraph bx-body-text">Move through the list with ${key('<span aria-hidden="true">&uarr;</span><span class="bx-visually-hidden-text">Up arrow</span>')} and ${key('<span aria-hidden="true">&darr;</span><span class="bx-visually-hidden-text">Down arrow</span>')}.</p>` },
];
