import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Count for a field by id', tag: 'bx-character-count', settings: { for: 'sample-description', limit: 60 }, html: '' },
  { name: 'Wrapping a text field', tag: 'bx-character-count', settings: { limit: 40 }, html: '<bx-text-input label="Short description" value="Portal for individual returns" hint="Appears in the project list."></bx-text-input>' },
  { name: 'Over the limit', tag: 'bx-character-count', settings: { limit: 30 }, html: '<bx-text-input label="Short description" value="Portal for individual and business returns"></bx-text-input>' },
];
