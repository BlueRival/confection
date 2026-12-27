import type { Sample } from '../../../../spec-support/sample.ts';

const SETUP = `<li>Prepare the project.<ol class="cf-ordered-list cf-ordered-list--nested"><li>Choose a name.</li><li>Set the budget.<ol class="cf-ordered-list cf-ordered-list--nested"><li>Ask for last year's costs.</li><li>Add 10 percent.</li></ol></li></ol></li><li>Invite the owner.</li>`;
const MIXED = `<li>Prepare the project.<ul class="cf-unordered-list cf-unordered-list--nested"><li>Name</li><li>Budget<ol class="cf-ordered-list cf-ordered-list--nested"><li>Ask for last year's costs.</li><li>Add 10 percent.</li></ol></li></ul></li><li>Invite the owner.</li>`;

export const samples: readonly Sample[] = [
  { name: 'Three levels of numbers', tag: 'cf-ordered-list', html: SETUP },
  { name: 'Three levels with their own markers', tag: 'cf-ordered-list', settings: { markers: 'I A 1' }, html: SETUP },
  { name: 'Three levels, with bullets in numbers', tag: 'cf-ordered-list', settings: { markers: '1 arrow-right a' }, html: MIXED },
];
