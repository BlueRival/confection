import type { Sample } from '../../../../spec-support/sample.ts';

const GRID = 'position: relative; display: grid; align-items: center; justify-items: center;';
const LOGO =
  '<svg slot="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="12" r="7" fill="var(--cf-color-dataviz-categorical-5)"/><circle cx="16" cy="12" r="6" fill="var(--cf-color-dataviz-categorical-2)" fill-opacity="0.8"/></svg>';

export const samples: readonly Sample[] = [
  {
    name: 'Every shape',
    html: `<div style="${GRID} grid-template-columns: repeat(4, 1fr); min-inline-size: 44rem; gap: 2rem; padding: 1rem">
  <cf-diagram-node label="Booking service" detail="Takes orders" icon="server"></cf-diagram-node>
  <cf-diagram-node shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node shape="cylinder" label="Orders" detail="Database"></cf-diagram-node>
  <cf-diagram-node shape="tube" label="New orders" detail="Queue"></cf-diagram-node>
  <cf-diagram-node shape="document" label="Invoice" detail="PDF"></cf-diagram-node>
  <cf-diagram-node shape="stack" label="Warehouse staff" icon="users"></cf-diagram-node>
  <cf-diagram-node label="Payment company" emphasis="quiet" icon="external"></cf-diagram-node>
</div>`,
  },
  {
    name: 'A system in colors of the brand, with states',
    html: `<div style="${GRID} grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem">
  <cf-diagram-node id="system-shop" label="Shop" detail="Website" icon="globe" color="1" status="success" status-text="Healthy"></cf-diagram-node>
  <cf-diagram-node id="system-orders" label="Orders" detail="Service" icon="server" color="2" emphasis="strong" status="warning" status-text="Slow"></cf-diagram-node>
  <cf-diagram-node id="system-data" shape="cylinder" label="Order data" color="5"></cf-diagram-node>
  <cf-diagram-node id="system-pay" label="Coinwell" detail="Takes payments" emphasis="quiet" badge="New">${LOGO}</cf-diagram-node>
  <cf-diagram-node id="system-queue" shape="tube" label="Shipments" color="7"></cf-diagram-node>
  <cf-diagram-node id="system-old" label="Old warehouse" retired></cf-diagram-node>
  <cf-diagram-node id="system-note" shape="note" label="Note" detail="A person moves the last orders by hand." style="grid-column: 3"></cf-diagram-node>
  <cf-connector from="system-shop" to="system-orders" label="Order"></cf-connector>
  <cf-connector from="system-orders" to="system-data" arrows="both"></cf-connector>
  <cf-connector from="system-shop" to="system-pay"></cf-connector>
  <cf-connector from="system-orders" to="system-queue" line="dashed"></cf-connector>
  <cf-connector from="system-queue" to="system-old" arrows="none" state="closed"></cf-connector>
  <cf-connector from="system-old" to="system-note" line="dotted" arrows="none"></cf-connector>
</div>`,
  },
  {
    name: 'A decision in a flow',
    html: `<div style="${GRID} grid-template-columns: repeat(4, 1fr); min-inline-size: 48rem; gap: 3rem 4rem; padding: 1rem">
  <cf-diagram-node id="flow-start" shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node id="flow-check" shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node id="flow-pack" label="Pack the order"></cf-diagram-node>
  <cf-diagram-node id="flow-end" shape="pill" emphasis="strong" label="Order sent"></cf-diagram-node>
  <cf-diagram-node id="flow-buy" label="Order more stock" style="grid-column: 2"></cf-diagram-node>
  <cf-connector from="flow-start" to="flow-check"></cf-connector>
  <cf-connector from="flow-check" to="flow-pack" label="Yes"></cf-connector>
  <cf-connector from="flow-pack" to="flow-end"></cf-connector>
  <cf-connector from="flow-check" to="flow-buy" label="No"></cf-connector>
</div>`,
  },
];
