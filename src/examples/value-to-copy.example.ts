import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Value to copy',
  group: 'Actions',
  description:
    'A value that a reader needs somewhere else, with a button that copies it. The `button` copies the text of the element that its setting `copy-from` points to, so the value is written once.',
  samples: [
    {
      name: 'Identifiers of a project',
      html: `<cf-key-value-list>
  <cf-key-value-list-row label="Project ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-project-id">records-storefront-prod</span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy project ID"
        copy-from="#copy-project-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
  <cf-key-value-list-row label="Billing account ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-billing-id">01F867-99257B-001217</span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy billing account ID"
        copy-from="#copy-billing-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
</cf-key-value-list>`,
    },
    {
      name: 'One value with a labeled button',
      html: `<div class="cf-cluster">
  <span class="cf-monospace-text" id="copy-endpoint">https://api.example.test/v2/projects</span>
  <cf-button variant="secondary" label="Copy endpoint" copy-from="#copy-endpoint"></cf-button>
</div>`,
    },
  ],
};
