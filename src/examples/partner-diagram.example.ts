import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'System with partners',
  group: 'Diagrams',
  description:
    'A system that hands work to other companies, each with its own logo and color. It is a `diagram-canvas` with a `diagram-group` for our side and one for the partners. The logo of a company goes into the slot `icon` of its `diagram-node`, and the connector to it has the same color. The companies are made up.',
  samples: [
    {
      name: 'An online shop and three partners',
      html: `<cf-diagram-canvas label="Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.">
    <cf-diagram-node id="shop-customer" label="Customer" icon="person"></cf-diagram-node>
    <cf-diagram-group label="Brightcart" detail="Our own systems" color="2">
    <cf-diagram-node id="shop-site" label="Online shop" detail="Website" color="2"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="var(--cf-color-dataviz-categorical-2)"/><path d="M6 8h12l-1.5 8h-9z" fill="white"/></svg></cf-diagram-node>
    <cf-diagram-node id="shop-orders" label="Orders" icon="server"></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group label="Partners" border="dashed">
    <cf-diagram-node id="shop-pay" label="Coinwell" detail="Payments" color="5"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="7" fill="var(--cf-color-dataviz-categorical-5)"/><circle cx="16" cy="12" r="6" fill="var(--cf-color-dataviz-categorical-4)" fill-opacity="0.85"/></svg></cf-diagram-node>
    <cf-diagram-node id="shop-ship" label="Northhaul" detail="Delivery" color="1"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)"/><path d="M12 9l5 10H7z" fill="white"/></svg></cf-diagram-node>
    <cf-diagram-node id="shop-mail" label="Pingpost" detail="Messages" color="3"><svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--cf-color-dataviz-categorical-3)"/><path d="M5 9l7 5 7-5v7H5z" fill="white"/></svg></cf-diagram-node>
    </cf-diagram-group>
    <cf-connector from="shop-customer" to="shop-site" ></cf-connector>
    <cf-connector from="shop-site" to="shop-orders" ></cf-connector>
    <cf-connector from="shop-orders" to="shop-pay" label="Charge" color="5"></cf-connector>
    <cf-connector from="shop-orders" to="shop-ship" label="Parcel" color="1"></cf-connector>
    <cf-connector from="shop-orders" to="shop-mail" label="Order sent" line="dashed" color="3"></cf-connector>
    </cf-diagram-canvas>`,
    },
  ],
};
