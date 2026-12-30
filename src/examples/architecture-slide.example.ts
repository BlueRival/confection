import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

export const example: Example = {
  title: 'Architecture slide',
  group: 'Slides',
  description:
    'A drawing of at most 9 parts that proves the title, with its steps in words. It is a `slide-frame` with a `diagram-canvas` over an `ordered-list`, and the numbers in the list are the steps on the links.',
  samples: [
    {
      name: 'A drawing and its steps',
      html: slide({
        id: 'architecture-path',
        title: 'Staff reach the service through one protected path',
        page: 10,
        body: `<cf-diagram-canvas data-inner="drawing" label="Staff go through a VPN gateway and the shared network to the booking service, which keeps its data in a database."></cf-diagram-canvas>
<cf-ordered-list>
  <li>Staff sign in and connect over the VPN.</li>
  <li>The gateway lets them reach the booking service and nothing else.</li>
  <li>The service reads and writes bookings. No other project can.</li>
</cf-ordered-list>`,
        source: 'Architecture sheet, October 31, 2026',
      }),
      inner: {
        drawing: {
          data: {
            nodes: [
              { id: 'staff', label: 'Staff', shape: 'stack' },
              {
                label: 'Cloud',
                color: 1,
                nodes: [
                  { id: 'gateway', label: 'VPN gateway' },
                  { id: 'service', label: 'Booking service' },
                  { id: 'data', label: 'Bookings', shape: 'cylinder' },
                ],
              },
            ],
            links: [
              { from: 'staff', to: 'gateway', step: 1 },
              { from: 'gateway', to: 'service', step: 2 },
              { from: 'service', to: 'data', arrows: 'both', step: 3 },
            ],
          },
        },
      },
    },
  ],
};
