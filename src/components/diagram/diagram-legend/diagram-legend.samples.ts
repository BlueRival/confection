import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Shapes, lines and frames',
    tag: 'cf-diagram-legend',
    settings: { label: 'Legend' },
    html: `<cf-diagram-legend-item label="Service"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Person" icon="person"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Several of the same" shape="stack"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Data store" shape="cylinder"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Queue" shape="tube"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Document" shape="document"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Note" shape="note"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Run by somebody else" emphasis="quiet" icon="external"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Data" symbol="connector"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Event" symbol="connector" line="dashed"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Dependency" symbol="connector" line="dotted"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Both ways" symbol="connector" arrows="both"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Network" symbol="group" border="dashed"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Project" symbol="group"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Number of a step" symbol="step"></cf-diagram-legend-item>`,
  },
  {
    name: 'Colors with a meaning',
    tag: 'cf-diagram-legend',
    settings: { label: 'Who runs it' },
    html: `<cf-diagram-legend-item label="Shop team" color="2"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Payment team" color="5"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Delivery team" color="1"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Order" symbol="connector" color="2"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Money" symbol="connector" color="5"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Delivery area" symbol="group" color="1"></cf-diagram-legend-item>`,
  },
  {
    name: 'Beside a process',
    tag: 'cf-diagram-legend',
    settings: { label: 'Legend', direction: 'down' },
    html: `<cf-diagram-legend-item label="Start" shape="pill"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="End" shape="pill" emphasis="strong"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Step"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Decision" shape="diamond"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Next step" symbol="connector"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Came from" symbol="connector" arrows="start"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Belongs together" symbol="connector" arrows="none"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Closed on purpose" symbol="connector" state="closed"></cf-diagram-legend-item>
  <cf-diagram-legend-item label="Broken" symbol="connector" state="broken"></cf-diagram-legend-item>`,
  },
];
