import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { key: 'compute', label: 'Compute', value: '$7,900' },
  { key: 'storage', label: 'Storage', value: '$3,100' },
  { key: 'network', label: 'Network', value: '$1,480' },
  { key: 'support', label: 'Support', value: '$640' },
];

const item = (label: string, section: string, settings: string): string =>
  `<cf-legend-item label="${label}" section="${section}" ${settings}></cf-legend-item>`;
const DIAGRAM = [
  item('Service', 'Shapes', 'symbol="node"'),
  item('Person', 'Shapes', 'symbol="node" icon="person"'),
  item('Data store', 'Shapes', 'symbol="node" shape="cylinder"'),
  item('Queue', 'Shapes', 'symbol="node" shape="tube"'),
  item('Decision', 'Shapes', 'symbol="node" shape="diamond"'),
  item('End', 'Shapes', 'symbol="node" shape="pill" emphasis="strong"'),
  item('Run by somebody else', 'Shapes', 'symbol="node" emphasis="quiet" icon="external"'),
  item('Data', 'Lines', 'symbol="connector"'),
  item('Event', 'Lines', 'symbol="connector" line="dashed"'),
  item('Both ways', 'Lines', 'symbol="connector" arrows="both"'),
  item('Closed on purpose', 'Lines', 'symbol="connector" state="closed"'),
  item('Number of a step', 'Lines', 'symbol="step"'),
  item('Network', 'Areas', 'symbol="group" border="dashed"'),
  item('Shop team', 'Areas', 'symbol="group" color="2"'),
  item('Has a warning', 'Marks', 'icon="warning" color="severity-high"'),
  item('Checked', 'Marks', 'icon="check" color="1"'),
].join('\n  ');

export const samples: readonly Sample[] = [
  { name: 'The legend of a chart', tag: 'cf-legend', settings: { items: ITEMS, label: 'Spend by service' }, html: '' },
  {
    name: 'Entries to press, one switched off, with values and shapes',
    tag: 'cf-legend',
    settings: {
      interactive: true,
      showValues: true,
      label: 'Measures',
      hidden: ['forecast'],
      items: [
        { key: 'actual', label: 'Actual', value: '$13,120', shape: 'line' },
        { key: 'forecast', label: 'Forecast', value: '$14,000', shape: 'diamond' },
        { key: 'alerts', label: 'Alerts', value: '3', shape: 'triangle' },
        { key: 'critical', label: 'Critical findings', value: '1', color: 'severity-critical', shape: 'dot' },
        { key: 'budget', label: 'Budget', value: '$15,000', tone: 'neutral', shape: 'line' },
      ],
    },
    html: '',
  },
  {
    name: 'The legend of a diagram, in sections',
    tag: 'cf-legend',
    settings: { heading: 'Legend', framed: true, layout: 'columns', label: 'Legend of the diagram' },
    html: DIAGRAM,
  },
];
