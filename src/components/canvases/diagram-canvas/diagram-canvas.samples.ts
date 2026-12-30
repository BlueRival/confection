import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'A network with sites and links',
    tag: 'cf-diagram-canvas',
    settings: {
      label: 'The office reaches the service network over a VPN with two tunnels.',
      data: {
        nodes: [
          {
            label: 'Office, Denver',
            border: 'dashed',
            nodes: [
              { id: 'users', label: 'Staff', detail: '10.10.0.0/16', shape: 'stack', icon: 'users' },
              { id: 'router', label: 'Core router', detail: '2 uplinks', icon: 'wifi', color: 1 },
            ],
          },
          {
            label: 'Service network',
            detail: 'Region us-central',
            border: 'dashed',
            nodes: [
              { id: 'gateway', label: 'VPN gateway', icon: 'shield', color: 5, status: 'success', statusText: 'Healthy' },
              {
                label: 'Project: patient portal',
                color: 7,
                nodes: [
                  { id: 'app', label: 'Portal', detail: '10.20.16.0/24', icon: 'server' },
                  { id: 'data', label: 'Records', shape: 'cylinder' },
                ],
              },
            ],
          },
        ],
        links: [
          { from: 'users', to: 'router' },
          { from: 'router', to: 'gateway', arrows: 'both', label: 'VPN, 3 Gbps' },
          { from: 'gateway', to: 'app', arrows: 'both' },
          { from: 'app', to: 'data', arrows: 'both' },
        ],
      },
    },
    html: '',
  },
  {
    name: 'An organization, from the top down',
    tag: 'cf-diagram-canvas',
    settings: {
      label: 'The head of support leads three teams. The first has two roles, and one of them is open.',
      direction: 'down',
      data: {
        nodes: [
          { id: 'head', label: 'Head of support', icon: 'person', color: 1 },
          { id: 'first', label: 'Service desk', detail: '8 people' },
          { id: 'field', label: 'Field support', detail: '5 people' },
          { id: 'tools', label: 'Tools', detail: '3 people' },
          { id: 'night', label: 'Night shift lead' },
          { id: 'open', label: 'Day shift lead', emphasis: 'quiet', badge: 'Open' },
        ],
        links: [
          { from: 'head', to: 'first', arrows: 'none' },
          { from: 'head', to: 'field', arrows: 'none' },
          { from: 'head', to: 'tools', arrows: 'none' },
          { from: 'first', to: 'night', arrows: 'none' },
          { from: 'first', to: 'open', arrows: 'none' },
        ],
      },
    },
    html: '',
  },
  {
    name: 'A process in lanes, one for each team',
    tag: 'cf-diagram-canvas',
    settings: {
      label: 'A customer asks for a refund, support checks it, and finance pays it.',
      lanes: true,
      data: {
        nodes: [
          {
            label: 'Customer',
            nodes: [
              { id: 'ask', label: 'Ask for a refund', shape: 'pill' },
              { id: 'end', label: 'Money arrives', shape: 'pill', emphasis: 'strong' },
            ],
          },
          {
            label: 'Support',
            nodes: [
              { id: 'read', label: 'Read the request' },
              { id: 'check', label: 'Within 30 days?', shape: 'diamond' },
              { id: 'no', label: 'Explain why not' },
            ],
          },
          { label: 'Finance', nodes: [{ id: 'pay', label: 'Send the money' }] },
        ],
        links: [
          { from: 'ask', to: 'read' },
          { from: 'read', to: 'check' },
          { from: 'check', to: 'no', label: 'No' },
          { from: 'check', to: 'pay', label: 'Yes' },
          { from: 'pay', to: 'end' },
        ],
      },
    },
    html: '',
  },
];
