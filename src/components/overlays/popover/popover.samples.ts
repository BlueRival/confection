import type { Sample } from '../../../../spec-support/sample.ts';

const OWNER =
  '<p class="cf-paragraph cf-body-text">The Records team owns storefront-prod. Ask the project owner for access to its budget and findings.</p>';

export const samples: readonly Sample[] = [
  {
    name: 'Open, with close button and actions',
    tag: 'cf-popover',
    settings: { open: true, heading: 'Project owner', closable: true, triggerLabel: 'Project details' },
    html: `${OWNER}<cf-button slot="footer" variant="tertiary" size="sm">Copy project ID</cf-button><cf-button slot="footer" size="sm">Email owner</cf-button>`,
  },
  {
    name: 'Open at the end, named by a label',
    tag: 'cf-popover',
    settings: { open: true, label: 'Project details', placement: 'end', triggerLabel: 'Details' },
    html: OWNER,
  },
  {
    name: 'Closed, with its own trigger',
    tag: 'cf-popover',
    settings: { heading: 'Project owner', placement: 'center', triggerLabel: 'Who owns this?' },
    html: '<cf-button slot="trigger" variant="tertiary" icon-start="info">Who owns this?</cf-button>' + OWNER,
  },
];
