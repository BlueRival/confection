import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

export const example: Example = {
  title: 'Architecture slide',
  group: 'Slides',
  description:
    'A drawing of at most 9 parts that proves the title, with its steps in words. It is a `slide-frame` with a `diagram-canvas` over an `ordered-list`, and the numbers in the list are the steps on the connectors.',
  samples: [
    {
      name: 'A drawing and its steps',
      html: slide({
        id: 'architecture-path',
        title: 'Staff reach the service through one protected path',
        page: 10,
        body: `<cf-diagram-canvas label="Staff go through a VPN gateway and the shared network to the booking service, which keeps its data in a database.">
  <cf-diagram-node id="slide-staff" shape="stack" label="Staff"></cf-diagram-node>
  <cf-diagram-group label="Cloud" color="1">
    <cf-diagram-node id="slide-gateway" label="VPN gateway"></cf-diagram-node>
    <cf-diagram-node id="slide-service" label="Booking service"></cf-diagram-node>
    <cf-diagram-node id="slide-data" shape="cylinder" label="Bookings"></cf-diagram-node>
  </cf-diagram-group>
  <cf-connector from="slide-staff" to="slide-gateway" step="1"></cf-connector>
  <cf-connector from="slide-gateway" to="slide-service" step="2"></cf-connector>
  <cf-connector from="slide-service" to="slide-data" arrows="both" step="3"></cf-connector>
</cf-diagram-canvas>
<cf-ordered-list>
  <li>Staff sign in and connect over the VPN.</li>
  <li>The gateway lets them reach the booking service and nothing else.</li>
  <li>The service reads and writes bookings. No other project can.</li>
</cf-ordered-list>`,
        source: 'Architecture sheet, October 31, 2026',
      }),
    },
  ],
};
