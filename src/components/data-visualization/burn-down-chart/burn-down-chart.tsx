// Implements components/burn-down-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip,
// data table, legend, and burn-down chart classes inside its shadow root.
import { Component, Element, Prop } from '@stencil/core';
import { CfBurnChartBase } from '../../../shared/burn-down-chart/burn-chart-base';
import type { BurnLine } from '../../../shared/burn-down-chart/burn-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows the work remaining each day of a sprint or project against the ideal line. `data` is
 * [{ date: '2026-10-05', remaining }], one row for every calendar day from the start to the end, with `remaining` left
 * out (or `null`) for days that have not happened. `total` is the work at the start, and defaults to the first value.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to the remaining line and the ideal line.
 * @part plot - The focusable plot area.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-burn-down-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../chart-annotation/chart-annotation.css',
    'burn-down-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'burn-down-chart.host.css',
  ],
  shadow: true,
})
export class CfBurnDownChart extends CfBurnChartBase {
  @Element() host!: HTMLElement;

  /** The work that remains at the start. The default is the first value. */
  @Prop() total?: number;
  /** The name of the series of remaining work. Without it, the text `remaining` of the language of the page: "Remaining" in English. */
  @Prop() remainingLabel?: string;

  protected override kind: TextKey = 'burnDownChart';

  protected override get prefix(): string {
    return 'cf-burn-down-chart';
  }

  protected override get lines(): BurnLine[] {
    const values = this.dates.map((d) => (typeof d.remaining === 'number' ? d.remaining : null));
    const start = this.total ?? values.find((v) => v !== null) ?? 0;
    return [
      { key: 'remaining', label: this.remainingLabel ?? textOf(this.host, 'remaining'), type: 'actual', slot: 1, values },
      { key: 'ideal', label: textOf(this.host, 'ideal'), type: 'ideal', slot: 0, values: this.ideal(start, 0) },
    ];
  }
}
