import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Supply chain',
  group: 'Diagrams',
  description:
    'Who delivers what to whom, and where it is stuck. It is a `diagram-canvas` with one `diagram-node` for each company. The connector with `state="broken"` shows a delivery that does not arrive. The companies are made up.',
  samples: [
    {
      name: 'Two suppliers, a factory and two ways to sell',
      html: `<cf-diagram-canvas label="Two suppliers deliver to the factory, which delivers to two shops">
    <cf-diagram-node id="chain-wood" label="Mapleworks" detail="Wood, 60% of the cost" color="8"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="10" height="10" fill="var(--cf-color-dataviz-categorical-8)"/><rect x="13" y="1" width="10" height="10" rx="5" fill="var(--cf-color-dataviz-categorical-8)"/><rect x="1" y="13" width="10" height="10" rx="5" fill="var(--cf-color-dataviz-categorical-8)"/><rect x="13" y="13" width="10" height="10" fill="var(--cf-color-dataviz-categorical-8)"/></svg></cf-diagram-node>
    <cf-diagram-node id="chain-cloth" label="Fibra" detail="Cloth, 25% of the cost" color="7"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0" fill="none" stroke="var(--cf-color-dataviz-categorical-7)" stroke-width="3" stroke-linecap="round"/></svg></cf-diagram-node>
    <cf-diagram-node id="chain-factory" label="Our factory" icon="wrench" emphasis="strong" detail="Chairs"></cf-diagram-node>
    <cf-diagram-node id="chain-shop" label="Brightcart" detail="Sells online" color="2"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="var(--cf-color-dataviz-categorical-2)"/><path d="M6 8h12l-1.5 8h-9z" fill="white"/></svg></cf-diagram-node>
    <cf-diagram-node id="chain-store" label="Own stores" icon="bag" detail="12 stores"></cf-diagram-node>
    <cf-connector from="chain-wood" to="chain-factory" label="Weekly" color="8"></cf-connector>
    <cf-connector from="chain-cloth" to="chain-factory" label="Monthly" color="7" state="broken"></cf-connector>
    <cf-connector from="chain-factory" to="chain-shop" color="2"></cf-connector>
    <cf-connector from="chain-factory" to="chain-store" ></cf-connector>
    </cf-diagram-canvas>`,
    },
  ],
};
