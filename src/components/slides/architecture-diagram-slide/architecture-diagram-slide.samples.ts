import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Diagram with step list',
    html: `<section class="cf-slide-frame cf-architecture-diagram-slide" aria-labelledby="slide-business-unit-traffic-reaches-on-premise"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-business-unit-traffic-reaches-on-premise">Business unit traffic reaches on-premises systems through the shared network</h2></header><div class="cf-slide-frame__body "><div class="cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps"><div class="cf-architecture-diagram-slide__diagram"><cf-diagram-canvas label="Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database">
    <cf-diagram-group label="On-premises network" border="dashed">
      <cf-diagram-node id="slide1-users" shape="stack" label="Users" icon="users"></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group label="Cloud organization" color="1">
      <cf-diagram-node id="slide1-gateway" style="grid-area: 1 / 1" label="VPN gateway" detail="Networking" icon="shield"></cf-diagram-node>
      <cf-diagram-node id="slide1-network" style="grid-area: 1 / 2" label="Shared network" detail="Networking" icon="wifi"></cf-diagram-node>
      <cf-diagram-node id="slide1-service" style="grid-area: 2 / 2" label="Container service" detail="Project" icon="server"></cf-diagram-node>
      <cf-diagram-node id="slide1-data" style="grid-area: 2 / 1" shape="cylinder" label="Database"></cf-diagram-node>
    </cf-diagram-group>
    <cf-connector from="slide1-users" to="slide1-gateway" step="1"></cf-connector>
    <cf-connector from="slide1-gateway" to="slide1-network" step="2"></cf-connector>
    <cf-connector from="slide1-network" to="slide1-service" from-side="bottom" to-side="top" step="3"></cf-connector>
    <cf-connector from="slide1-service" to="slide1-data" from-side="start" to-side="end" arrows="both" step="4"></cf-connector>
  </cf-diagram-canvas><cf-diagram-legend label="Legend"><cf-diagram-legend-item label="Group of people" shape="stack" icon="users"></cf-diagram-legend-item><cf-diagram-legend-item label="Service"></cf-diagram-legend-item><cf-diagram-legend-item label="Data store" shape="cylinder"></cf-diagram-legend-item><cf-diagram-legend-item label="Data" symbol="connector"></cf-diagram-legend-item><cf-diagram-legend-item label="Both ways" symbol="connector" arrows="both"></cf-diagram-legend-item><cf-diagram-legend-item label="Number of a step" symbol="step"></cf-diagram-legend-item></cf-diagram-legend></div><ol class="cf-architecture-diagram-slide__steps" aria-label="Steps"><li class="cf-architecture-diagram-slide__step">Business unit users connect from the business unit network.</li><li class="cf-architecture-diagram-slide__step">The VPN gateway receives traffic over the encrypted tunnel.</li><li class="cf-architecture-diagram-slide__step">The shared network routes the request to the container service.</li><li class="cf-architecture-diagram-slide__step">The container service reads the database.</li></ol></div></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">11</p></div></footer></section>`,
  },
  {
    name: 'Structure only',
    html: `<section class="cf-slide-frame cf-architecture-diagram-slide" aria-labelledby="slide-business-unit-workloads-sit-in-projects-"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-business-unit-workloads-sit-in-projects-">Business unit workloads sit in projects under the organization</h2></header><div class="cf-slide-frame__body "><div class="cf-architecture-diagram-slide__layout"><div class="cf-architecture-diagram-slide__diagram"><cf-diagram-canvas label="Two zones: the on-premises network and the cloud organization">
    <cf-diagram-group label="On-premises network" border="dashed">
      <cf-diagram-node id="slide2-users" shape="stack" label="Business unit users" icon="users"></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group label="Cloud organization" color="1">
      <cf-diagram-node id="slide2-gateway" label="VPN gateway" detail="Networking" icon="shield"></cf-diagram-node>
      <cf-diagram-node id="slide2-network" label="Shared network" detail="Networking" icon="wifi"></cf-diagram-node>
      <cf-diagram-node id="slide2-service" label="Container service" detail="Business unit project" icon="server"></cf-diagram-node>
      <cf-diagram-node id="slide2-data" shape="cylinder" label="Database"></cf-diagram-node>
    </cf-diagram-group>
    <cf-connector from="slide2-users" to="slide2-gateway"></cf-connector>
    <cf-connector from="slide2-gateway" to="slide2-network"></cf-connector>
    <cf-connector from="slide2-network" to="slide2-service"></cf-connector>
    <cf-connector from="slide2-service" to="slide2-data" arrows="both"></cf-connector>
  </cf-diagram-canvas><cf-diagram-legend label="Legend"><cf-diagram-legend-item label="Group of people" shape="stack" icon="users"></cf-diagram-legend-item><cf-diagram-legend-item label="Service"></cf-diagram-legend-item><cf-diagram-legend-item label="Data store" shape="cylinder"></cf-diagram-legend-item><cf-diagram-legend-item label="Data" symbol="connector"></cf-diagram-legend-item><cf-diagram-legend-item label="Both ways" symbol="connector" arrows="both"></cf-diagram-legend-item></cf-diagram-legend></div></div></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">10</p></div></footer></section>`,
  },
  {
    name: 'Diagram with step list, later slide',
    html: `<section class="cf-slide-frame cf-architecture-diagram-slide" aria-labelledby="slide-the-vpn-is-the-only-path-between-the-bus"><header class="cf-slide-frame__header"><h2 class="cf-slide-frame__title" id="slide-the-vpn-is-the-only-path-between-the-bus">The VPN is the only path between the business unit network and the hub</h2></header><div class="cf-slide-frame__body "><div class="cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps"><div class="cf-architecture-diagram-slide__diagram"><cf-diagram-canvas label="Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database">
    <cf-diagram-group label="On-premises network" border="dashed">
      <cf-diagram-node id="slide3-users" shape="stack" label="Users" icon="users"></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group label="Cloud organization" color="1">
      <cf-diagram-node id="slide3-gateway" style="grid-area: 1 / 1" label="VPN gateway" detail="Networking" icon="shield"></cf-diagram-node>
      <cf-diagram-node id="slide3-network" style="grid-area: 1 / 2" label="Shared network" detail="Networking" icon="wifi"></cf-diagram-node>
      <cf-diagram-node id="slide3-service" style="grid-area: 2 / 2" label="Container service" detail="Project" icon="server"></cf-diagram-node>
      <cf-diagram-node id="slide3-data" style="grid-area: 2 / 1" shape="cylinder" label="Database"></cf-diagram-node>
    </cf-diagram-group>
    <cf-connector from="slide3-users" to="slide3-gateway" step="1"></cf-connector>
    <cf-connector from="slide3-gateway" to="slide3-network" step="2"></cf-connector>
    <cf-connector from="slide3-network" to="slide3-service" from-side="bottom" to-side="top" step="3"></cf-connector>
    <cf-connector from="slide3-service" to="slide3-data" from-side="start" to-side="end" arrows="both" step="4"></cf-connector>
  </cf-diagram-canvas><cf-diagram-legend label="Legend"><cf-diagram-legend-item label="Group of people" shape="stack" icon="users"></cf-diagram-legend-item><cf-diagram-legend-item label="Service"></cf-diagram-legend-item><cf-diagram-legend-item label="Data store" shape="cylinder"></cf-diagram-legend-item><cf-diagram-legend-item label="Data" symbol="connector"></cf-diagram-legend-item><cf-diagram-legend-item label="Both ways" symbol="connector" arrows="both"></cf-diagram-legend-item><cf-diagram-legend-item label="Number of a step" symbol="step"></cf-diagram-legend-item></cf-diagram-legend></div><ol class="cf-architecture-diagram-slide__steps" aria-label="Steps"><li class="cf-architecture-diagram-slide__step">Business unit users connect from the business unit network.</li><li class="cf-architecture-diagram-slide__step">The VPN gateway receives traffic over the encrypted tunnel.</li><li class="cf-architecture-diagram-slide__step">The shared network routes the request to the container service.</li><li class="cf-architecture-diagram-slide__step">The container service reads the database.</li></ol></div></div><footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">12</p></div></footer></section>`,
  },
];
