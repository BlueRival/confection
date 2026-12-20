import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'cf-ordered-list', html: '<li>Create the project.</li><li>Set the budget.</li><li>Invite the owner.</li>' },
  {
    name: 'Spaced',
    tag: 'cf-ordered-list',
    settings: { variant: 'spaced' },
    html: '<li>Create the project.</li><li>Set the budget.</li><li>Invite the owner.</li>',
  },
  {
    name: 'Nested',
    tag: 'cf-ordered-list',
    html: '<li>Prepare</li><li>Deploy<ol class="cf-ordered-list cf-ordered-list--nested"><li>Plan the change.</li><li>Apply the change.</li></ol></li><li>Verify</li>',
  },
];
