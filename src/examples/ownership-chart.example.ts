import type { Example } from '../../spec-support/sample.ts';
import { BRIGHTCART, COINWELL, NORTHHAUL } from '../shared/sample-logos.ts';

export const example: Example = {
  title: 'Ownership chart',
  group: 'Diagrams',
  description:
    'Which company owns which, and how much of it. It is a `diagram-canvas` that runs down, with the share as the label of each link. A dashed line is a part and a solid line the whole. The companies are made up.',
  samples: [
    {
      name: 'A holding and three companies',
      tag: 'cf-diagram-canvas',
      settings: {
        direction: 'down',
        label: 'The holding owns all of Brightcart and Coinwell, and part of Northhaul',
        data: {
          nodes: [
            { id: 'top', label: 'Orchard Holding', icon: 'briefcase', emphasis: 'strong' },
            { id: 'shop', label: 'Brightcart', color: 2, src: BRIGHTCART },
            { id: 'pay', label: 'Coinwell', color: 5, src: COINWELL },
            { id: 'ship', label: 'Northhaul', color: 1, badge: 'New', src: NORTHHAUL },
          ],
          links: [
            { from: 'top', to: 'shop', label: '100%' },
            { from: 'top', to: 'pay', label: '100%' },
            { from: 'top', to: 'ship', label: '35%', line: 'dashed' },
          ],
        },
      },
      html: '',
    },
  ],
};
