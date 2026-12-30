import type { Example } from '../../spec-support/sample.ts';
import { BRIGHTCART, FIBRA, MAPLEWORKS } from '../shared/sample-logos.ts';

export const example: Example = {
  title: 'Supply chain',
  group: 'Diagrams',
  description:
    'Who delivers what to whom, and where it is stuck. It is a `diagram-canvas` with one node for each company. The link with the state `broken` shows a delivery that does not arrive. The companies are made up.',
  samples: [
    {
      name: 'Two suppliers, a factory and two ways to sell',
      tag: 'cf-diagram-canvas',
      settings: {
        label: 'Two suppliers deliver to the factory, which delivers to two shops',
        data: {
          nodes: [
            { id: 'wood', label: 'Mapleworks', detail: 'Wood, 60% of the cost', color: 8, src: MAPLEWORKS },
            { id: 'cloth', label: 'Fibra', detail: 'Cloth, 25% of the cost', color: 7, src: FIBRA },
            { id: 'factory', label: 'Our factory', icon: 'wrench', emphasis: 'strong', detail: 'Chairs' },
            { id: 'shop', label: 'Brightcart', detail: 'Sells online', color: 2, src: BRIGHTCART },
            { id: 'store', label: 'Own stores', icon: 'bag', detail: '12 stores' },
          ],
          links: [
            { from: 'wood', to: 'factory', label: 'Weekly', color: 8 },
            { from: 'cloth', to: 'factory', label: 'Monthly', color: 7, state: 'broken' },
            { from: 'factory', to: 'shop', color: 2 },
            { from: 'factory', to: 'store' },
          ],
        },
      },
      html: '',
    },
  ],
};
