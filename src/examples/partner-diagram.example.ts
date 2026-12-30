import type { Example } from '../../spec-support/sample.ts';
import { BRIGHTCART, COINWELL, NORTHHAUL, PINGPOST } from '../shared/sample-logos.ts';

export const example: Example = {
  title: 'System with partners',
  group: 'Diagrams',
  description:
    'A system that hands work to other companies, each with its own logo and color. It is a `diagram-canvas` with one group for our side and one for the partners. The logo of a company is the `src` of its node, and the link to it has the same color. In the second sample a card stands in the place of a node: it is in the canvas with `slot` set to the id of that node. The companies are made up.',
  samples: [
    {
      name: 'An online shop and three partners',
      tag: 'cf-diagram-canvas',
      settings: {
        label: 'Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.',
        data: {
          nodes: [
            { id: 'customer', label: 'Customer', icon: 'person' },
            {
              label: 'Brightcart',
              detail: 'Our own systems',
              color: 2,
              nodes: [
                { id: 'site', label: 'Online shop', detail: 'Website', color: 2, src: BRIGHTCART },
                { id: 'orders', label: 'Orders', icon: 'server' },
              ],
            },
            {
              label: 'Partners',
              border: 'dashed',
              nodes: [
                { id: 'pay', label: 'Coinwell', detail: 'Payments', color: 5, src: COINWELL },
                { id: 'ship', label: 'Northhaul', detail: 'Delivery', color: 1, src: NORTHHAUL },
                { id: 'mail', label: 'Pingpost', detail: 'Messages', color: 3, src: PINGPOST },
              ],
            },
          ],
          links: [
            { from: 'customer', to: 'site' },
            { from: 'site', to: 'orders' },
            { from: 'orders', to: 'pay', label: 'Charge', color: 5 },
            { from: 'orders', to: 'ship', label: 'Parcel', color: 1 },
            { from: 'orders', to: 'mail', label: 'Order sent', line: 'dashed', color: 3 },
          ],
        },
      },
      html: '',
    },
    {
      name: 'A card in the place of a node',
      tag: 'cf-diagram-canvas',
      settings: {
        label: 'The online shop sends an order, which a person can pause, to Northhaul.',
        data: {
          nodes: [
            { id: 'shop', label: 'Brightcart', detail: 'Online shop', color: 2, src: BRIGHTCART },
            { id: 'order', label: 'Order 4812' },
            { id: 'carrier', label: 'Northhaul', detail: 'Delivery', color: 1, src: NORTHHAUL },
          ],
          links: [
            { from: 'shop', to: 'order', label: 'Paid' },
            { from: 'order', to: 'carrier', label: 'Parcel' },
          ],
        },
      },
      html: `<cf-card slot="order" heading="Order 4812"><p>3 chairs, ready to ship.</p><cf-button slot="footer" variant="secondary" size="sm">Pause the order</cf-button></cf-card>`,
    },
  ],
};
