import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', tag: 'bx-ordered-list', html: '<li>Create the project.</li><li>Set the budget.</li><li>Invite the owner.</li>' },
  { name: 'Spaced', tag: 'bx-ordered-list', settings: { variant: 'spaced' }, html: '<li>Create the project.</li><li>Set the budget.</li><li>Invite the owner.</li>' },
  { name: 'Nested', tag: 'bx-ordered-list', html: '<li>Prepare</li><li>Deploy<bx-ordered-list nested><li>Plan the change.</li><li>Apply the change.</li></bx-ordered-list></li><li>Verify</li>' },
];
