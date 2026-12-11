import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Off', tag: 'bx-switch', settings: { label: 'Email me budget alerts' }, html: '' },
  { name: 'On with state text', tag: 'bx-switch', settings: { label: 'Email me budget alerts', checked: true, showState: true }, html: '' },
  { name: 'On with a hint', tag: 'bx-switch', settings: { label: 'Require approval for production changes', hint: 'Changes to production projects wait for an approver before they apply.', checked: true }, html: '' },
];
