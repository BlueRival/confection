import type { Sample } from '../../../../spec-support/sample.ts';

const OWNER = '<p class="bx-paragraph bx-body-text">The Records team owns storefront-prod. Ask the project owner for access to its budget and findings.</p>';

export const samples: readonly Sample[] = [
  { name: 'Open, with close button and actions', tag: 'bx-popover', settings: { open: true, heading: 'Project owner', closable: true, triggerLabel: 'Project details' }, html: `${OWNER}<bx-button slot="footer" variant="tertiary" size="sm">Copy project ID</bx-button><bx-button slot="footer" size="sm">Email owner</bx-button>` },
  { name: 'Open at the end, named by a label', tag: 'bx-popover', settings: { open: true, label: 'Project details', placement: 'end', triggerLabel: 'Details' }, html: OWNER },
  { name: 'Closed, with its own trigger', tag: 'bx-popover', settings: { heading: 'Project owner', placement: 'center', triggerLabel: 'Who owns this?' }, html: '<bx-button slot="trigger" variant="tertiary" icon-start="info">Who owns this?</bx-button>' + OWNER },
];
