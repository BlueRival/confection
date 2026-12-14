// The base class of the charts that draw a list of rows, which is all of them except the histogram. The class is in a file of its own because
// Stencil reads a base class only through an import.
import { Prop } from '@stencil/core';
import type { ChartRow } from './chart.helpers';
import { CfChartFrame } from './chart-frame';

export abstract class CfChart extends CfChartFrame {
  /** The data to draw, as a list of rows. */
  @Prop() data: ChartRow[] = [];
}
