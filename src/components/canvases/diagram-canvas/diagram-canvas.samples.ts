import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A network with sites and links',
    tag: 'cf-diagram-canvas',
    settings: { label: 'The office reaches the service network over a VPN with two tunnels.' },
    html: `<cf-diagram-group label="Office, Denver" border="dashed">
    <cf-diagram-node id="net-users" shape="stack" label="Staff" detail="10.10.0.0/16" icon="users"></cf-diagram-node>
    <cf-diagram-node id="net-router" label="Core router" detail="2 uplinks" icon="wifi" color="1"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group label="Service network" detail="Region us-central" border="dashed">
    <cf-diagram-node id="net-gateway" label="VPN gateway" icon="shield" color="5" status="success" status-text="Healthy"></cf-diagram-node>
    <cf-diagram-group label="Project: patient portal" color="7">
      <cf-diagram-node id="net-app" label="Portal" detail="10.20.16.0/24" icon="server"></cf-diagram-node>
      <cf-diagram-node id="net-data" shape="cylinder" label="Records"></cf-diagram-node>
    </cf-diagram-group>
  </cf-diagram-group>
  <cf-connector from="net-users" to="net-router"></cf-connector>
  <cf-connector from="net-router" to="net-gateway" arrows="both" label="VPN, 3 Gbps"></cf-connector>
  <cf-connector from="net-gateway" to="net-app" arrows="both"></cf-connector>
  <cf-connector from="net-app" to="net-data" arrows="both"></cf-connector>`,
  },
  {
    name: 'An organization, from the top down',
    tag: 'cf-diagram-canvas',
    settings: { label: 'The head of support leads three teams. The first has two roles, and one of them is open.', direction: 'down' },
    html: `<cf-diagram-node id="org-head" label="Head of support" icon="person" color="1"></cf-diagram-node>
  <cf-diagram-node id="org-first" label="Service desk" detail="8 people"></cf-diagram-node>
  <cf-diagram-node id="org-field" label="Field support" detail="5 people"></cf-diagram-node>
  <cf-diagram-node id="org-tools" label="Tools" detail="3 people"></cf-diagram-node>
  <cf-diagram-node id="org-night" label="Night shift lead"></cf-diagram-node>
  <cf-diagram-node id="org-open" label="Day shift lead" emphasis="quiet" badge="Open"></cf-diagram-node>
  <cf-connector from="org-head" to="org-first" arrows="none"></cf-connector>
  <cf-connector from="org-head" to="org-field" arrows="none"></cf-connector>
  <cf-connector from="org-head" to="org-tools" arrows="none"></cf-connector>
  <cf-connector from="org-first" to="org-night" arrows="none"></cf-connector>
  <cf-connector from="org-first" to="org-open" arrows="none"></cf-connector>`,
  },
  {
    name: 'A process in lanes, one for each team',
    tag: 'cf-diagram-canvas',
    settings: { label: 'A customer asks for a refund, support checks it, and finance pays it.', lanes: true },
    html: `<cf-diagram-group label="Customer">
    <cf-diagram-node id="lane-ask" shape="pill" label="Ask for a refund"></cf-diagram-node>
    <cf-diagram-node id="lane-end" shape="pill" emphasis="strong" label="Money arrives"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group label="Support">
    <cf-diagram-node id="lane-read" label="Read the request"></cf-diagram-node>
    <cf-diagram-node id="lane-check" shape="diamond" label="Within 30 days?"></cf-diagram-node>
    <cf-diagram-node id="lane-no" label="Explain why not"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group label="Finance">
    <cf-diagram-node id="lane-pay" label="Send the money"></cf-diagram-node>
  </cf-diagram-group>
  <cf-connector from="lane-ask" to="lane-read"></cf-connector>
  <cf-connector from="lane-read" to="lane-check"></cf-connector>
  <cf-connector from="lane-check" to="lane-no" label="No"></cf-connector>
  <cf-connector from="lane-check" to="lane-pay" label="Yes"></cf-connector>
  <cf-connector from="lane-pay" to="lane-end"></cf-connector>`,
  },
];
