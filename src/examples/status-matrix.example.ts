import type { Example, SampleValue } from '../../spec-support/sample.ts';

const MET: SampleValue = { text: 'Met', tone: 'success', icon: 'check', iconOnly: true };
const PARTIAL: SampleValue = { text: 'Partial', tone: 'warning', icon: 'warning' };
const NOT_MET: SampleValue = { text: 'Not met', tone: 'error', icon: 'close' };
const NOT_NEEDED: SampleValue = { text: 'Not needed', tone: 'info', icon: 'minus' };
const NOT_APPLICABLE: SampleValue = { text: 'Not applicable', tone: 'neutral', icon: 'remove-circle' };

const LEGEND = `<div class="cf-cluster" role="group" aria-label="What the colors mean">
    <cf-tag tone="success" icon-name="check" label="Met"></cf-tag>
    <cf-tag tone="warning" icon-name="warning" label="Partial"></cf-tag>
    <cf-tag tone="error" icon-name="close" label="Not met"></cf-tag>
    <cf-tag tone="info" icon-name="minus" label="Not needed"></cf-tag>
    <cf-tag tone="neutral" icon-name="remove-circle" label="Not applicable"></cf-tag>
  </div>`;
const page = (id: string, caption: string): string => `<div class="cf-stack">
  ${LEGEND}
  <cf-table data-inner="${id}" caption="${caption}" fill-cells></cf-table>
</div>`;

export const example: Example = {
  title: 'Status matrix',
  group: 'Charts',
  description:
    'A state for each pair of a row and a column, such as each requirement for each product. The colors show where the problems are before any word is read. It is a `table` with `fill-cells`, and a legend of `tag`s.',
  samples: [
    {
      name: 'Security controls for six products',
      html: page('controls', 'Security controls by product, December 2026'),
      inner: {
        controls: {
          columns: [
            { label: 'Control' },
            { label: 'Storefront' },
            { label: 'Archive' },
            { label: 'Billing' },
            { label: 'Orders' },
            { label: 'Booking' },
            { label: 'Analytics' },
          ],
          rows: [
            ['Multi-factor sign-in', MET, MET, MET, MET, MET, MET],
            ['Encryption at rest', MET, MET, MET, MET, MET, PARTIAL],
            ['Audit logging', MET, MET, MET, PARTIAL, MET, MET],
            ['Vulnerability scanning', MET, PARTIAL, MET, PARTIAL, MET, MET],
            ['Backups tested in 2026', PARTIAL, MET, NOT_MET, NOT_MET, MET, NOT_APPLICABLE],
            ['Network segmentation', MET, MET, MET, MET, PARTIAL, MET],
            ['Private service access', MET, MET, NOT_NEEDED, MET, MET, NOT_NEEDED],
            ['Card data stored apart', MET, NOT_APPLICABLE, MET, MET, NOT_APPLICABLE, NOT_APPLICABLE],
          ],
        },
      },
    },
    {
      name: 'What each supplier fulfills',
      html: page('suppliers', 'Requirements by supplier'),
      inner: {
        suppliers: {
          columns: [{ label: 'Requirement' }, { label: 'Northwind Paper' }, { label: 'Alder Print' }, { label: 'Fairway Goods' }],
          rows: [
            ['Delivery in two days', MET, PARTIAL, MET],
            ['Recycled material', MET, MET, NOT_MET],
            ['Order by interface', NOT_MET, MET, MET],
            ['Storage on site', NOT_NEEDED, MET, NOT_NEEDED],
            ['Cold transport', NOT_APPLICABLE, NOT_APPLICABLE, MET],
          ],
        },
      },
    },
  ],
};
