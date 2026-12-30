import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Architecture sheet',
  group: 'Documents',
  description:
    'A drawing of a system for a review, with everything a reader needs beside it. It is a `diagram-canvas` over a numbered list and a list of open points, closed by a `drawing-title-block`. The numbers in the list are the steps on the links.',
  samples: [
    {
      name: 'A booking system in review',
      html: `<div class="cf-stack">
  <cf-diagram-canvas data-inner="drawing" label="Staff reach the booking service over a VPN, and every booking is copied to the data warehouse"></cf-diagram-canvas>
  <div class="cf-grid">
    <section aria-label="Flow">
      <ol>
        <li>Staff connect from the office network.</li>
        <li>The gateway sends the request to the booking service.</li>
        <li>The service reads and writes the bookings.</li>
        <li>Each new booking is copied to the data warehouse.</li>
      </ol>
    </section>
    <section aria-label="Open points">
      <ul>
        <li>Who approves access to the data warehouse?</li>
        <li>The gateway has one tunnel until the second line is ready.</li>
      </ul>
    </section>
  </div>
  <div class="cf-drawing-title-block"><div class="cf-drawing-title-block__header"><h2 class="cf-drawing-title-block__title">Booking system, network and data</h2></div><dl class="cf-drawing-title-block__fields"><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Project</dt><dd class="cf-drawing-title-block__field-value">Booking</dd></div><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Status</dt><dd class="cf-drawing-title-block__field-value">In review</dd></div><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Date</dt><dd class="cf-drawing-title-block__field-value">October 28, 2026</dd></div><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Owner</dt><dd class="cf-drawing-title-block__field-value">Platform team</dd></div><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Version</dt><dd class="cf-drawing-title-block__field-value">0.3.0</dd></div><div class="cf-drawing-title-block__field"><dt class="cf-drawing-title-block__field-label">Sheet</dt><dd class="cf-drawing-title-block__field-value">1 of 1</dd></div></dl></div>
</div>`,
      inner: {
        drawing: {
          data: {
            nodes: [
              { label: 'Office network', border: 'dashed', nodes: [{ id: 'staff', label: 'Booking staff', shape: 'stack', icon: 'users' }] },
              {
                label: 'Service network',
                detail: 'Run by the platform team',
                border: 'dashed',
                nodes: [
                  { id: 'gateway', label: 'VPN gateway', icon: 'shield' },
                  {
                    label: 'Project: booking',
                    color: 1,
                    nodes: [
                      { id: 'app', label: 'Booking service', icon: 'server', badge: 'New' },
                      { id: 'data', label: 'Bookings', detail: 'Database', shape: 'cylinder' },
                      { id: 'copy', label: 'Data warehouse', detail: 'Reports', shape: 'cylinder' },
                    ],
                  },
                ],
              },
            ],
            links: [
              { from: 'staff', to: 'gateway', step: 1, arrows: 'both' },
              { from: 'gateway', to: 'app', step: 2, arrows: 'both' },
              { from: 'app', to: 'data', step: 3, arrows: 'both' },
              { from: 'app', to: 'copy', step: 4, line: 'dashed' },
            ],
          },
        },
      },
    },
  ],
};
