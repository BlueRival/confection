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
    html: '<cf-diagram-canvas data-inner="zone" label="Two services in one project, inside the zone of the company"></cf-diagram-canvas>',
    inner: {
      zone: {
        data: {
          nodes: [
            {
              label: 'Company network',
              detail: 'Run by the platform team',
              border: 'dashed',
              nodes: [
                { id: 'gateway', label: 'Gateway', icon: 'shield' },
                {
                  label: 'Project: booking',
                  color: 5,
                  nodes: [
                    { id: 'app', label: 'Booking service' },
                    { id: 'data', label: 'Bookings', shape: 'cylinder' },
                  ],
                },
              ],
            },
          ],
          links: [
            { from: 'gateway', to: 'app' },
            { from: 'app', to: 'data', arrows: 'both' },
          ],
        },
      },
    },
  },
  {
    name: 'Two groups that a link joins as a whole',
    html: '<cf-diagram-canvas data-inner="move" label="The old data center is copied to the new one"></cf-diagram-canvas>',
    inner: {
      move: {
        data: {
          nodes: [
            {
              id: 'old',
              label: 'Old data center',
              color: 4,
              nodes: [
                { label: 'Files', shape: 'cylinder' },
                { label: 'Mail', icon: 'mail' },
              ],
            },
            {
              id: 'new',
              label: 'New data center',
              color: 8,
              nodes: [
                { label: 'Files', shape: 'cylinder' },
                { label: 'Mail', icon: 'mail' },
              ],
            },
          ],
          links: [{ from: 'old', to: 'new', label: 'Copied every night', line: 'dashed' }],
        },
      },
    },
  },
];
