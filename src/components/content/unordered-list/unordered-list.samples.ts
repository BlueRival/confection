import type { Sample } from '../../../../spec-support/sample.ts';

// Three levels: bullets, numbers in the bullets, and bullets in the numbers.
const RELEASE = `<li>Before the release<ol class="cf-ordered-list cf-ordered-list--nested"><li>Freeze the code.</li><li>Run the full test.<ul class="cf-unordered-list cf-unordered-list--nested"><li>On the staging system</li><li>With a copy of real data</li></ul></li></ol></li><li>After the release<ol class="cf-ordered-list cf-ordered-list--nested"><li>Watch the error rate for one hour.</li><li>Tell the support team.</li></ol></li>`;

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'cf-unordered-list', html: '<li>Production</li><li>Staging</li><li>Test</li>' },
  { name: 'Three levels, with numbers in bullets', tag: 'cf-unordered-list', html: RELEASE },
  { name: 'Three levels with their own markers', tag: 'cf-unordered-list', settings: { markers: 'check A +' }, html: RELEASE },
];
