import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'cf-unordered-list', html: '<li>Production</li><li>Staging</li><li>Test</li>' },
  { name: 'Plain', tag: 'cf-unordered-list', settings: { variant: 'plain' }, html: '<li>Production</li><li>Staging</li><li>Test</li>' },
  {
    name: 'Nested',
    tag: 'cf-unordered-list',
    html: '<li>Environments<ul class="cf-unordered-list cf-unordered-list--nested"><li>Production</li><li>Staging</li></ul></li><li>Owners</li>',
  },
];
