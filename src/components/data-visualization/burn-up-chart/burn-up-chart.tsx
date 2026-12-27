// Implements components/burn-up-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and burn-up chart classes inside its shadow root.
import { Component, Element, Prop } from '@stencil/core';
import { CfBurnChartBase } from '../../../shared/burn-down-chart/burn-chart-base';
import type { BurnLine } from '../../../shared/burn-down-chart/burn-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows the work completed each day against the total scope and the ideal line. `data` is
 * [{ date: '2026-10-05', done, scope }], one row for every calendar day from the start to the end. `done` is left out
 * (or `null`) for days that have not happened. `scope` is the total work on that date; a date with no `scope` keeps the
 * scope of the date before it.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to the completed line, the scope line, and the ideal line.
 * @part plot - The focusable plot area.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-burn-up-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../chart-annotation/chart-annotation.css',
    'burn-up-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'burn-up-chart.host.css',
  ],
  shadow: true,
})
export class CfBurnUpChart extends CfBurnChartBase {
  @Element() host!: HTMLElement;

  /** The name of the completed series. Without it, the text `completed` of the language of the page: "Completed" in English. */
  @Prop() doneLabel?: string;

  protected override kind: TextKey = 'burnUpChart';

  protected override get prefix(): string {
    return 'cf-burn-up-chart';
  }

  protected override get lines(): BurnLine[] {
    let scope = 0;
    const scopes = this.dates.map((d) => {
      if (typeof d.scope === 'number') {
        scope = d.scope;
      }
      return scope;
    });
    const done = this.dates.map((d) => (typeof d.done === 'number' ? d.done : null));
    return [
      { key: 'done', label: this.doneLabel ?? textOf(this.host, 'completed'), type: 'actual', slot: 1, values: done },
      { key: 'scope', label: textOf(this.host, 'scope'), type: 'actual', slot: 2, values: scopes },
      { key: 'ideal', label: textOf(this.host, 'ideal'), type: 'ideal', slot: 0, values: this.ideal(0, scopes.at(-1) ?? 0) },
    ];
  }
}
