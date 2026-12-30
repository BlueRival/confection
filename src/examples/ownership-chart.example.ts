import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Ownership chart',
  group: 'Diagrams',
  description:
    'Which company owns which, and how much of it. It is a `diagram-canvas` that runs down, with the share as the label of each `connector`. A dashed line is a part and a solid line the whole. The companies are made up.',
  samples: [
    {
      name: 'A holding and three companies',
      html: `<cf-diagram-canvas direction="down" label="The holding owns all of Brightcart and Coinwell, and part of Northhaul">
    <cf-diagram-node id="own-top" label="Orchard Holding" icon="briefcase" emphasis="strong"></cf-diagram-node>
    <cf-diagram-node id="own-shop" label="Brightcart" color="2"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="var(--cf-color-dataviz-categorical-2)"/><path d="M6 8h12l-1.5 8h-9z" fill="white"/></svg></cf-diagram-node>
    <cf-diagram-node id="own-pay" label="Coinwell" color="5"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="7" fill="var(--cf-color-dataviz-categorical-5)"/><circle cx="16" cy="12" r="6" fill="var(--cf-color-dataviz-categorical-4)" fill-opacity="0.85"/></svg></cf-diagram-node>
    <cf-diagram-node id="own-ship" label="Northhaul" color="1" badge="New"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)"/><path d="M12 9l5 10H7z" fill="white"/></svg></cf-diagram-node>
    <cf-connector from="own-top" to="own-shop" label="100%"></cf-connector>
    <cf-connector from="own-top" to="own-pay" label="100%"></cf-connector>
    <cf-connector from="own-top" to="own-ship" label="35%" line="dashed"></cf-connector>
    </cf-diagram-canvas>`,
    },
  ],
};
