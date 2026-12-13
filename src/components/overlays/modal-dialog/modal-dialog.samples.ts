import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Open, with actions', tag: 'bx-modal-dialog', settings: { open: true, heading: 'Edit budget alert' }, html: '<p class="bx-paragraph bx-body-text">The alert emails the project owners when spending reaches the amount you choose. Changes apply to the next billing day.</p><bx-button slot="footer" variant="tertiary">Cancel</bx-button><bx-button slot="footer">Save alert</bx-button>' },
  { name: 'Open, small, persistent', tag: 'bx-modal-dialog', settings: { open: true, heading: 'Unsaved changes', size: 'sm', persistent: true }, html: '<p class="bx-paragraph bx-body-text">A click outside this dialog does not close it. Press Escape or choose Cancel to leave.</p><bx-button slot="footer" variant="tertiary">Cancel</bx-button><bx-button slot="footer">Save changes</bx-button>' },
  { name: 'Open, large alert, no actions', tag: 'bx-modal-dialog', settings: { open: true, heading: 'Review firewall rules', size: 'lg', alert: true }, html: '<p class="bx-paragraph bx-body-text">This dialog is wide enough for a table of rules. Use the large size for content that needs 2 columns.</p>' },
];
