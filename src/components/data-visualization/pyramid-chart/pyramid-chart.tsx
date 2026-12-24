import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { HEIGHTS, formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { SIDE_GAP, shareText, sideColumns, sideName, sideValue, spreadLabels, textWidth } from '../../../shared/chart-parts/chart-parts';
import { ROW, TOP, WIDEST, levelShapes, pyramidLevels } from './pyramid-chart.helpers';
import type { LevelShape, PyramidLevel, PyramidPlot, PyramidPointFocus } from './pyramid-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows the levels of an order as a pyramid, with the top level first. The area of each level follows its value. `data` is
 * [{ label, value }]. A level without a value has no shape and reads "No data".
 *
 * @fires cf-point-focus - When a level becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-pyramid-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'pyramid-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'pyramid-chart.host.css',
  ],
  shadow: true,
})
export class CfPyramidChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the levels, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the column of levels in the table of the data. Without it, the text `level` of the language of the page: "Level" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a level becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<PyramidPointFocus>;

  protected override kind: TextKey = 'pyramidChart';

  private get levels(): PyramidLevel[] {
    return pyramidLevels(this.data);
  }
  protected override get readUnit(): TextKey {
    return 'unitLevel';
  }
  protected override get points(): ChartPoint[] {
    return this.levels.map(({ label, value }) => ({ label, value }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'level'), this.valueLabel ?? textOf(this.host, 'value'), textOf(this.host, 'shareOfTheTotal')];
  }
  protected override get tableRows(): string[][] {
    return this.levels.map(({ label, value, share }) => [label, formatValue(value, this.fmt), share === null ? '' : shareText(share)]);
  }

  // The texts of the levels need their own rows, so a pyramid with many levels is taller than its size.
  override get height(): number {
    return Math.max(HEIGHTS[this.size] ?? HEIGHTS.md, TOP * 2 + this.levels.length * ROW);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const level = this.levels[i];
    if (!level) {
      return null;
    }
    const value = formatValue(level.value, this.fmt);
    return { label: level.label, value: level.share === null ? value : textOf(this.host, 'ofTotal', { value, share: shareText(level.share) }) };
  }

  protected override renderTooltip(): VNode | null {
    const level = this.levels[this.active];
    if (!level) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{formatValue(level.value, this.fmt)}</span>
        <span class="cf-chart-tooltip__label">{level.label}</span>
        {level.share === null ? null : (
          <span class="cf-chart-tooltip__label">{textOf(this.host, 'percentOfTotal', { share: shareText(level.share) })}</span>
        )}
      </div>
    );
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const level = this.activeChanged() ? this.levels[this.active] : undefined;
    if (level) {
      this.cfPointFocus.emit({ index: this.active, label: level.label, value: level.value });
    }
  }

  private measure(w: number): PyramidPlot {
    const { levels } = this;
    const large = levels.some(({ value }) => (value ?? 0) >= 100000);
    const text = (v: number | null): string => formatValue(v, { ...this.fmt, compact: large });
    const {
      lines,
      left,
      right: edge,
    } = sideColumns(w, {
      names: levels.map(({ label }) => label),
      values: levels.map(({ value }) => text(value)),
      shares: levels.map((level) => this.shareOf(level)),
    });
    const height = this.height - TOP * 2;
    const base = Math.max(0, Math.min(edge - left, height * WIDEST));
    // The values stand beside the base, not at the far edge of a wide container, so each stays close to its level.
    const triangle = { center: left + base / 2, top: TOP, height, base };
    const shapes = levelShapes(levels, triangle);
    const rows = spreadLabels(
      shapes.map(({ y0, y1 }) => (y0 + y1) / 2),
      { gap: ROW, lo: TOP + ROW / 2, hi: this.height - TOP - ROW / 2 },
    );
    return { levels, lines, right: left + base, shift: Math.max(0, edge - left - base) / 2, triangle, shapes, rows, text };
  }

  private shareOf({ share }: PyramidLevel): string {
    return share === null ? '' : shareText(share);
  }

  protected override renderPlot(w: number): VNode | null {
    if (!this.levels.length) {
      return null;
    }
    const m = this.measure(w);
    return (
      <g transform={`translate(${m.shift},0)`}>
        {m.levels.map((level, i) => this.renderTexts(m, level, i))}
        {m.shapes.map((shape, i) => this.renderLevel(m, shape, i))}
      </g>
    );
  }

  // The texts of one level and the area around them that a pointer can reach.
  private renderTexts(m: PyramidPlot, level: PyramidLevel, i: number): VNode {
    const y = m.rows[i] ?? 0;
    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x={-m.shift}
          y={y - ROW / 2}
          width={this.width}
          height={ROW}
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {sideName(m.lines[i] ?? [], y, i === this.active)}
        {sideValue({ value: m.text(level.value), share: this.shareOf(level) }, m.right + SIDE_GAP, y)}
      </Fragment>
    );
  }

  // One level: its shape, and the line from its name to its edge.
  private renderLevel(
    { triangle: { center, base }, lines, rows, shift }: PyramidPlot,
    { y0, y1, half0, half1 }: LevelShape,
    i: number,
  ): VNode | null {
    const active = i === this.active;
    const [middle, half] = [(y0 + y1) / 2, (half0 + half1) / 2];
    if (active) {
      this.anchor = { x: center + shift, y: y0, below: y1, half };
    }
    if (y1 === y0) {
      return null;
    }
    const name = Math.max(...(lines[i] ?? []).map((line) => textWidth(line))) + 6;
    const bend = Math.max(name, center - base / 2 - SIDE_GAP / 2);
    return (
      <Fragment>
        <path class="cf-chart-axis__leader" d={`M${name},${rows[i]} L${bend},${rows[i]} L${center - half},${middle}`} pointer-events="none"></path>
        <path
          class={`cf-pyramid-chart__level cf-pyramid-chart__level--s${this.color} ${active ? 'cf-pyramid-chart__level--active' : ''}`}
          d={`M${center - half0},${y0} L${center + half0},${y0} L${center + half1},${y1} L${center - half1},${y1} Z`}
          onPointerEnter={() => {
            this.active = i;
          }}
        ></path>
      </Fragment>
    );
  }
}
