import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'One group with its color',
    tag: 'cf-diagram-group',
    settings: { label: 'Orders team', detail: 'One service', color: 2 },
    html: '<cf-diagram-node label="Orders" icon="server"></cf-diagram-node>',
  },
  {
    name: 'A zone around a project',
    html: `<cf-diagram-canvas label="Two services in one project, inside the zone of the company">
  <cf-diagram-group label="Company network" detail="Run by the platform team" border="dashed">
    <cf-diagram-node id="zone-gateway" label="Gateway" icon="shield"></cf-diagram-node>
    <cf-diagram-group label="Project: booking" color="5">
      <cf-diagram-node id="zone-app" label="Booking service"></cf-diagram-node>
      <cf-diagram-node id="zone-data" shape="cylinder" label="Bookings"></cf-diagram-node>
    </cf-diagram-group>
  </cf-diagram-group>
  <cf-connector from="zone-gateway" to="zone-app"></cf-connector>
  <cf-connector from="zone-app" to="zone-data" arrows="both"></cf-connector>
</cf-diagram-canvas>`,
  },
  {
    name: 'Two groups that a connector joins as a whole',
    html: `<cf-diagram-canvas label="The old data center is copied to the new one">
  <cf-diagram-group id="move-old" label="Old data center" color="4">
    <cf-diagram-node label="Files" shape="cylinder"></cf-diagram-node>
    <cf-diagram-node label="Mail" icon="mail"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group id="move-new" label="New data center" color="8">
    <cf-diagram-node label="Files" shape="cylinder"></cf-diagram-node>
    <cf-diagram-node label="Mail" icon="mail"></cf-diagram-node>
  </cf-diagram-group>
  <cf-connector from="move-old" to="move-new" label="Copied every night" line="dashed"></cf-connector>
</cf-diagram-canvas>`,
  },
];
