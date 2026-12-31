import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { GLYPH, HEIGHTS, formatValue, wrapLabel } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { FONT, SIDE_GAP, shareText } from '../../../shared/chart-parts/chart-parts';
import { inkClass, shadeClass } from '../../../shared/chart-shades';
import { outlineOf, pyramidLevels, pyramidPlot, pyramidStops } from './pyramid-chart.helpers';
import { insideTexts, sideTexts } from './pyramid-chart.parts';
import type { AmountText, LevelTexts, PyramidLevel, PyramidPart, PyramidPlot, PyramidStop } from './pyramid-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The share of the width that a name beside the pyramid can take.
const NAME_ROOM = 0.4;

/**
 * A chart that shows the levels of an order as a pyramid, with the top level first. All levels have the same height, and the text beside each says how much it
 * holds. `data` is [{ label, value }]. A level can be split: [{ label, children: [{ label, value }] }], and holds the sum of its parts. A level without a
 * value reads "No data".
 *
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-pyramid-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../../../shared/chart-shades.css',
    'pyramid-chart.css',
    '../../../shared/skeleton-shape.css',
    'pyramid-chart.host.css',
  ],
  shadow: true,
})
export class CfPyramidChart extends CfRowChart {
  @Element() host!: HTMLElement;

  /** The categorical color of all levels, from 1 to 8. Without it, the levels take shades of the scale of the palette, the strongest at the top. */
  @Prop() color?: number;
  /** The name of the column of levels in the table of the data. Without it, the text `level` of the language of the page: "Level" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  protected override kind: TextKey = 'pyramidChart';

  private get levels(): PyramidLevel[] {
    return pyramidLevels(this.data);
  }
  protected override get readUnit(): TextKey {
    return 'unitLevel';
  }
  private get stops(): PyramidStop[] {
    return pyramidStops(this.levels);
  }
  protected override get points(): ChartPoint[] {
    return this.stops.map(({ label, value, series }) => ({ label, value, ...(series === undefined ? {} : { series }) }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'level'), this.valueLabel ?? textOf(this.host, 'value'), textOf(this.host, 'shareOfTheTotal')];
  }
  protected override get tableRows(): string[][] {
    return this.stops.map(({ label, series, value, share }) => [
      series === undefined ? label : `${series}, ${label}`,
      formatValue(value, this.fmt),
      share === null ? '' : shareText(share),
    ]);
  }

  // The texts of the levels need their own rows, so a pyramid with many levels is taller than its size.
  override get height(): number {
    return this.measure(this.width).height;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const stop = this.stops[i];
    if (!stop) {
      return null;
    }
    const value = formatValue(stop.value, this.fmt);
    return {
      label: stop.series === undefined ? stop.label : `${stop.series}, ${stop.label}`,
      value: stop.share === null ? value : textOf(this.host, 'ofTotal', { value, share: shareText(stop.share) }),
    };
  }

  protected override renderTooltip(): VNode | null {
    const [stop, reading] = [this.stops[this.active], this.reading()];
    if (!stop || !reading) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{formatValue(stop.value, this.fmt)}</span>
        <span class="cf-chart-tooltip__label">{reading.label}</span>
        {stop.share === null ? null : (
          <span class="cf-chart-tooltip__label">{textOf(this.host, 'percentOfTotal', { share: shareText(stop.share) })}</span>
        )}
      </div>
    );
  }

  // The texts of every level, with names cut to the room beside the pyramid.
  private get texts(): LevelTexts[] {
    const { levels } = this;
    const large = levels.some(({ value }) => (value ?? 0) >= 100000);
    const amount = ({ value, share }: PyramidPart): AmountText => ({
      value: formatValue(value, { ...this.fmt, compact: large }),
      share: share === null ? '' : `(${shareText(share)})`,
    });
    const chars = Math.max(8, Math.min(24, Math.floor((this.width * NAME_ROOM) / (FONT * GLYPH))));
    return levels.map((level) => ({
      ...amount(level),
      name: wrapLabel(level.label, chars),
      parts: level.parts.map((part) => ({ ...amount(part), label: part.label })),
    }));
  }

  private measure(w: number): PyramidPlot {
    return pyramidPlot(this.texts, [w, HEIGHTS[this.size] ?? HEIGHTS.md]);
  }

  protected override renderPlot(w: number): VNode | null {
    const { levels, texts } = this;
    if (!levels.length) {
      return null;
    }
    const plot = this.measure(w);
    return (
      <g transform={`translate(${plot.shift},0)`}>
        {levels.map((level, i) => (
          <Fragment>
            {this.renderSide(plot, texts[i], i)}
            {(level.parts.length > 0 ? level.parts : [level]).map((_, part, all) => this.renderShape(plot, { level: i, part, count: all.length }))}
          </Fragment>
        ))}
      </g>
    );
  }

  private isActive({ level, part, split }: { level: number; part: number; split: boolean }): boolean {
    const stop = this.stops[this.active];
    return stop?.level === level && (stop.part === part || stop.part === -1 || !split);
  }
  private read(level: number, part: number): void {
    this.active = this.stops.findIndex((stop) => stop.level === level && stop.part === part);
  }

  // The texts beside a level, the line to them, and the area around them that a pointer can reach.
  private renderSide(plot: PyramidPlot, texts: LevelTexts | undefined, i: number): VNode {
    const { y0, y1, b0, b1 } = outlineOf(plot, i, [0, 1]);
    const [x, y] = [plot.base + SIDE_GAP * 2, (y0 + y1) / 2];
    return (
      <Fragment>
        <rect class="cf-chart-axis__hit" x={-plot.shift} y={y0} width={this.width} height={plot.step} onPointerEnter={() => this.read(i, -1)}></rect>
        <path class="cf-chart-axis__leader" d={`M${(b0 + b1) / 2 + SIDE_GAP},${y}H${x - SIDE_GAP / 2}`} pointer-events="none"></path>
        {texts ? sideTexts(texts, [x, y], plot.inside) : null}
      </Fragment>
    );
  }

  // One level, or one part of a split level, with its text on it.
  private renderShape(plot: PyramidPlot, { level, part, count }: { level: number; part: number; count: number }): VNode {
    const split = (this.levels[level]?.parts.length ?? 0) > 0;
    const active = this.isActive({ level, part, split });
    const outline = outlineOf(plot, level, [part, count]);
    const { y0, y1, a0, b0, a1, b1 } = outline;
    if (active) {
      const whole = this.stops[this.active]?.part === -1 ? outlineOf(plot, level, [0, 1]) : outline;
      this.anchor = {
        x: (whole.a0 + whole.b0 + whole.a1 + whole.b1) / 4 + plot.shift,
        y: y0,
        below: y1,
        half: (whole.b0 + whole.b1 - whole.a0 - whole.a1) / 4,
      };
    }
    const shown = split ? this.levels[level]?.parts[part] : this.levels[level];
    const color = shown?.value === null ? 'cf-pyramid-chart__level--empty' : shadeClass(level, this.levels.length, this.color);
    const texts = split && plot.inside ? this.texts[level]?.parts[part] : undefined;
    return (
      <Fragment>
        <path
          class={`cf-pyramid-chart__level ${color} ${active ? 'cf-pyramid-chart__level--active' : ''}`}
          d={`M${a0},${y0}L${b0},${y0}L${b1},${y1}L${a1},${y1}Z`}
          onPointerEnter={() => this.read(level, split ? part : -1)}
        ></path>
        {texts
          ? insideTexts(texts, outline, shown?.value === null ? 'cf-pyramid-chart__value' : inkClass(level, this.levels.length, this.color))
          : null}
      </Fragment>
    );
  }
}
