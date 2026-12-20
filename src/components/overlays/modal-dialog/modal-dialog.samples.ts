import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open, with actions',
    tag: 'cf-modal-dialog',
    settings: { open: true, heading: 'Edit budget alert' },
    html: '<p class="cf-paragraph cf-body-text">The alert emails the project owners when spending reaches the amount you choose. Changes apply to the next billing day.</p><cf-button slot="footer" variant="tertiary">Cancel</cf-button><cf-button slot="footer">Save alert</cf-button>',
  },
  {
    name: 'Open, small, persistent',
    tag: 'cf-modal-dialog',
    settings: { open: true, heading: 'Unsaved changes', size: 'sm', persistent: true },
    html: '<p class="cf-paragraph cf-body-text">A click outside this dialog does not close it. Press Escape or choose Cancel to leave.</p><cf-button slot="footer" variant="tertiary">Cancel</cf-button><cf-button slot="footer">Save changes</cf-button>',
  },
  {
    name: 'Open, large alert, no actions',
    tag: 'cf-modal-dialog',
    settings: { open: true, heading: 'Review firewall rules', size: 'lg', alert: true },
    html: '<p class="cf-paragraph cf-body-text">This dialog is wide enough for a table of rules. Use the large size for content that needs 2 columns.</p>',
  },
];
