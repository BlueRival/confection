// Implements components/bubble-chart/spec.md, spec version 0.1.0. A scatter plot whose marks are circles with an area
// that is proportional to a third value. Renders the css-elements bubble chart classes with the scatter plot's parts.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import type { FormatOptions } from '../../../shared/chart.helpers';
import { CfScatterPlotBase } from '../../../shared/scatter-plot/scatter-plot-base';
import type { ScatterItem } from '../../../shared/scatter-plot/scatter-plot.types';
import { LARGEST, bubbleKey } from './bubble-chart.parts';
import type { NumberFormat } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that plots each item by two numbers and sizes it by a third. `data` is [{ id, label, x, y, size, group }].
 * The area of a bubble is proportional to `size`, so a bubble with 4 times the value has 4 times the area and twice the
 * radius. Bubbles of at most 3 groups take the colors of the scatter plot. All other properties are the scatter plot's.
 *
 * @fires cf-point-focus - When a bubble becomes the active reading, by pointer or keyboard. detail: { index, id, label, group, x, y, size }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of the groups and the size key.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 * @part reference-line - A reference line.
 * @part size-key - The key that shows what the bubble sizes mean.
 */
@Component({
  tag: 'cf-bubble-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    '../scatter-plot/scatter-plot.css',
    'bubble-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'bubble-chart.host.css',
  ],
  shadow: true,
})
export class CfBubbleChart extends CfScatterPlotBase {
  @Element() host!: HTMLElement;

  /** The name of what the area of a bubble shows. Without it, the text `size` of the language of the page: "Size" in English. */
  @Prop() sizeLabel?: string;
  /** How a size value is written: as a number, an amount of money, or a percent. */
  @Prop() sizeFormat: NumberFormat = 'number';
  /** The unit written after a size value. */
  @Prop() sizeUnit = '';

  protected override kind: TextKey = 'bubbleChart';

  private get sizeFmt(): FormatOptions {
    return { format: this.sizeFormat, unit: this.sizeUnit };
  }
  // The scale uses every item, so a bubble keeps its size when a group is hidden.
  private get sizeMax(): number {
    return Math.max(1, ...(this.data ?? []).map((p) => (typeof p.size === 'number' ? p.size : 0)));
  }
  private get largest(): number {
    return Math.max(10, Math.min(LARGEST, this.width / 14));
  }

  protected override radius(p?: ScatterItem): number {
    return this.largest * Math.sqrt(Math.max(0, (p?.size ?? 0) / this.sizeMax));
  }

  protected override extras(p: ScatterItem | null): [string, string][] {
    return p
      ? [[this.sizeLabel ?? textOf(this.host, 'size'), formatValue(p.size, this.sizeFmt)]]
      : [[this.sizeLabel ?? textOf(this.host, 'size'), '']];
  }
  protected override drawOrder(items: { p: ScatterItem; i: number }[]): { p: ScatterItem; i: number }[] {
    return [...items].toSorted((a, b) => (b.p.size ?? 0) - (a.p.size ?? 0));
  }

  protected override mark(p: ScatterItem, x: number, y: number): VNode {
    const g = this.groupOf(p);
    return (
      <circle
        class={`cf-bubble-chart__bubble cf-bubble-chart__bubble--${g.other ? 'other' : `s${g.slot}`}`}
        cx={x}
        cy={y}
        r={Math.max(1, this.radius(p))}
      ></circle>
    );
  }

  protected override renderSizeKey(): VNode {
    return bubbleKey({
      host: this.host,
      max: this.sizeMax,
      largest: this.largest,
      label: this.sizeLabel ?? textOf(this.host, 'size'),
      format: this.sizeFormat,
      fmt: this.sizeFmt,
    });
  }
}
