import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'bx-unordered-list', html: '<li>Production</li><li>Staging</li><li>Test</li>' },
  { name: 'Plain', tag: 'bx-unordered-list', settings: { variant: 'plain' }, html: '<li>Production</li><li>Staging</li><li>Test</li>' },
  { name: 'Nested', tag: 'bx-unordered-list', html: '<li>Environments<bx-unordered-list nested><li>Production</li><li>Staging</li></bx-unordered-list></li><li>Owners</li>' },
];
