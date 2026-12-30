import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Print control',
  group: 'Actions',
  description:
    'A control that opens the print window of the browser. It is a `button` with the icon `printer` and one line of script, `window.print()`. The page needs a print stylesheet; the browser prints what that stylesheet leaves.',
  samples: [
    {
      name: 'A button with an icon and a text',
      html: `<cf-button variant="secondary" icon-start="printer" label="Print this page" onclick="window.print()"></cf-button>`,
    },
    {
      name: 'Only the icon, small',
      html: `<cf-button
  show="icon"
  variant="tertiary"
  size="sm"
  icon-start="printer"
  label="Print your confirmation"
  onclick="window.print()"
></cf-button>`,
    },
    {
      name: 'Under a confirmation, beside another action',
      html: `<cf-card heading="Your renewal is confirmed">
  <cf-key-value-list>
    <cf-key-value-list-row label="Reference number">REC-2026-004417</cf-key-value-list-row>
    <cf-key-value-list-row label="Valid until">October 31, 2027</cf-key-value-list-row>
  </cf-key-value-list>
  <div slot="footer" class="cf-cluster">
    <cf-button variant="primary" label="Done" href="#done"></cf-button>
    <cf-button variant="secondary" icon-start="printer" label="Print" onclick="window.print()"></cf-button>
  </div>
</cf-card>`,
    },
  ],
};
