// Implements components/radar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and radar chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { niceTicks, formatValue, tickFormat } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../../../shared/chart.helpers';
import { applyDefaults } from '../../../shared/defaults';
import { AXIS_GLYPH, CIRCLE_HEIGHTS, keepClear, labelBox, nearestSpoke, wrapOrCut } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { Box } from '../../../shared/chart-parts/chart-parts.labels';
import { MAX_AXES, MAX_SERIES, MIN_RADIUS, FONT, LINE } from './radar-chart.helpers';
import type { RadarLabelPlace, RadarPlot, RadarSeries } from './radar-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { series: [] as RadarSeries[] };

// How far from the top spoke a ring value starts, in px: past the 6 px ring around a point on the spoke, with 4 px clear.
const RING_VALUE_START = 10;

/**
 * A chart that plots up to 2 series on up to 6 axes that share one scale, drawn as filled shapes around a center.
 * `series` is [{ key, label }]. `data` is [{ label, values: { [key]: number } }], one row for each axis. `max` sets the
 * outer ring (default: the next clean number above the highest value). A chart with more than 6 axes or 2 series draws
 * a note that names the better form; its data table still lists every value.
 *
 * @fires cf-point-focus - When an axis becomes the active reading, by pointer or keyboard. detail: { index, label, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The series.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-radar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'radar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'radar-chart.host.css',
  ],
  shadow: true,
})
export class CfRadarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The series to draw, each with its name and the key of its values in each row. */
  @Prop({ mutable: true }) series: RadarSeries[] = [];
  /** The highest value, the outer ring. Left out, the next clean number above the highest value. */
  @Prop() max?: number;
  /** The name of the category column in the table of the data. Without it, the text `measure` of the language of the page: "Measure" in English. */
  @Prop() categoryLabel?: string;
  /** When an axis becomes the active reading, by pointer or keyboard. detail: { index, label, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string | undefined;
    values: Readonly<Record<string, number | null | undefined>> | undefined;
  }>;

  protected override kind: TextKey = 'radarChart';

  override componentWillRender(): void {
    applyDefaults<CfRadarChart>(this, DEFAULTS);
    super.componentWillRender();
  }

  override get height(): number {
    return CIRCLE_HEIGHTS[this.size] ?? CIRCLE_HEIGHTS.md;
  }
  private get axes(): ChartRow[] {
    return this.data ?? [];
  }
  private slotOf(s: RadarSeries, i: number): number {
    return Math.min(2, Math.max(1, s.slot ?? i + 1));
  }
  private get valid(): boolean {
    return this.axes.length >= 3 && this.axes.length <= MAX_AXES && this.series.length >= 1 && this.series.length <= MAX_SERIES;
  }
  private cellOf(r: ChartRow, s: RadarSeries): number | null {
    return r.values?.[s.key] ?? null;
  }

  protected override get points(): ChartPoint[] {
    return this.axes.map((r) => ({ label: r.label ?? '', value: null }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'measure'), ...this.series.map((s) => s.label)];
  }
  protected override get tableRows(): string[][] {
    return this.axes.map((r) => [r.label ?? '', ...this.series.map((s) => formatValue(this.cellOf(r, s), this.fmt))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const r = this.axes[i];
    if (!r) {
      return null;
    }
    return { value: this.series.map((s) => `${s.label} ${formatValue(this.cellOf(r, s), this.fmt)}`).join(', '), label: r.label ?? '' };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const r = this.axes[this.active];
      if (r) {
        this.cfPointFocus.emit({ index: this.active, label: r.label, values: r.values });
      }
    }
  }

  protected override renderLegend(): VNode | null {
    if (this.series.length < 2) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {this.series.map((s, i) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-legend__swatch--${this.slotOf(s, i)}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const r = this.axes[this.active];
    if (!r) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{r.label}</span>
        {this.series.map((s, i) => (
          <div class="cf-radar-chart__tooltip-row">
            <span class={`cf-chart-tooltip__key cf-radar-chart__key--s${this.slotOf(s, i)}`}></span>
            <span class="cf-chart-tooltip__value">{formatValue(this.cellOf(r, s), this.fmt)}</span>
            <span class="cf-chart-tooltip__label">{s.label}</span>
          </div>
        ))}
      </div>
    );
  }

  // The nearest axis to the pointer, by angle from the center.
  private pick(event: PointerEvent, cx: number, cy: number, n: number): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    this.active = nearestSpoke(event.clientX - box.left - cx, event.clientY - box.top - cy, n);
  }

  // The chart takes the room of the card: the labels wrap to the width that lets the outer ring be the largest at which every label is inside the drawing.
  // A wrap that cuts a label with an ellipsis is taken only when no other wrap keeps every label whole.
  private fitLabels(w: number, plotH: number, labelAt: RadarPlot['labelAt']): { R: number; lines: string[][] } {
    const boxesOf = (R: number, lines: string[][]): Box[] =>
      lines.flatMap((rowLines, i) => {
        const at = labelAt(i, R, rowLines.length);
        return rowLines.map((line, k) => labelBox({ x: at.x, y: at.first + k * LINE, text: line, size: FONT, glyph: AXIS_GLYPH, anchor: at.anchor }));
      });
    const inside = (box: Box): boolean => box.x0 >= 0 && box.x1 <= w && box.y0 >= 4 && box.y1 <= plotH - 2;
    const choices = [24, 18, 14, 11, 9].map((chars) => {
      const lines = this.axes.map((r) => wrapOrCut(r.label ?? '', chars, chars < 14 ? 3 : 2));
      let R = Math.floor(Math.min(w, plotH) / 2) - 2;
      while (R > MIN_RADIUS && !boxesOf(R, lines).every(inside)) {
        R -= 2;
      }
      return { R: Math.max(R, MIN_RADIUS), lines, cut: lines.some((l) => l.some((line) => line.endsWith('...'))) };
    });
    const whole = choices.filter((c) => !c.cut);
    const pool = whole.length ? whole : choices;
    return pool.reduce((best, c) => (c.R > best.R ? c : best), pool[0] ?? { R: MIN_RADIUS, lines: [], cut: false });
  }

  private measure(w: number, plotH: number): RadarPlot {
    const rows = this.axes;
    const n = rows.length;
    const cx = w / 2;
    const cy = plotH / 2;
    const angle = (i: number): number => -Math.PI / 2 + (2 * Math.PI * i) / n;
    // Where the lines of the label of axis i go when the outer ring has radius R: the anchor, and the baseline of the first line. Labels above the center sit above
    // their spoke, labels below it hang below, and the others are centered on it.
    const labelAt = (i: number, R: number, count: number): RadarLabelPlace => {
      const c = Math.cos(angle(i));
      const s = Math.sin(angle(i));
      const y = cy + (R + 14) * s;
      const first = s < -0.2 ? y - (count - 1) * LINE : s > 0.2 ? y + 10 : y - ((count - 1) * LINE) / 2 + 4;
      return { x: cx + (R + 14) * c, first, anchor: c > 0.2 ? 'start' : c < -0.2 ? 'end' : 'middle' };
    };
    const { R, lines } = this.fitLabels(w, plotH, labelAt);
    const values = rows.flatMap((r) => this.series.map((s) => r.values?.[s.key])).filter((v): v is number => typeof v === 'number');
    const ticks = niceTicks(0, this.max ?? Math.max(...values), 4).filter((t) => t > 0);
    const outer = nth(ticks, -1);
    const at = (i: number, r: number): [number, number] => [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
    const radius = (v: number): number => (Math.min(Math.max(v, 0), outer) / outer) * R;
    const fmtTick = tickFormat(ticks, this.fmt);
    // The scale numbers start beside the top spoke at the height of their rings, clear of the points on the spoke, over the shapes, with a halo. The outer ones come
    // first, and one that would touch another is left out.
    const outerFirst = [...ticks].toReversed();
    const keep = keepClear(
      outerFirst.map((t) =>
        labelBox({ x: cx + RING_VALUE_START, y: cy - radius(t) + 0.32 * FONT, text: fmtTick(t), size: FONT, glyph: AXIS_GLYPH, anchor: 'start' }),
      ),
    );
    const scale = outerFirst.map((t, k) => ({ t, shown: keep[k] === true }));
    return { cx, cy, R, lines, ticks, scale, angle, at, radius, fmtTick, labelAt };
  }

  // The note drawn in place of a chart whose data does not fit the form.
  private renderNote(w: number, plotH: number): VNode {
    const note = [
      'A radar chart shows 3 to 6 axes and up to 2 series.',
      'Use grouped bars or small multiples for this data. The table has every value.',
    ].flatMap((sentence) => wrapOrCut(sentence, Math.max(8, Math.floor((w - 16) / (13 * AXIS_GLYPH))), 3));
    return (
      <text class="cf-radar-chart__note" x={w / 2} y={plotH / 2 - ((note.length - 1) * 20) / 2} text-anchor="middle">
        {note.map((line, n) => (
          <tspan x={w / 2} dy={n ? 20 : 0}>
            {line}
          </tspan>
        ))}
      </text>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode {
    if (!this.valid) {
      return this.renderNote(w, plotH);
    }
    const rows = this.axes;
    const m = this.measure(w, plotH);
    const { cx, cy, at, radius } = m;
    if (this.active >= 0) {
      const row = rows[this.active];
      const [ax, ay] = at(this.active, Math.max(...this.series.map((s) => radius(row?.values?.[s.key] ?? 0))));
      this.anchor = { x: ax, y: ay };
    }
    const ring = (t: number): string =>
      `${rows
        .map(
          (_, i) =>
            `${i ? 'L' : 'M'}${at(i, radius(t))
              .map((c) => c.toFixed(1))
              .join(',')}`,
        )
        .join('')}Z`;
    const shape = (s: RadarSeries): string =>
      `${rows
        .map(
          (r, i) =>
            `${i ? 'L' : 'M'}${at(i, radius(r.values?.[s.key] ?? 0))
              .map((c) => c.toFixed(1))
              .join(',')}`,
        )
        .join('')}Z`;
    return (
      <Fragment>
        {m.ticks.map((t) => (
          <path class="cf-radar-chart__ring" d={ring(t)}></path>
        ))}
        {rows.map((_, i) => (
          <line
            class={`cf-radar-chart__spoke ${i === this.active ? 'cf-radar-chart__spoke--active' : ''}`}
            x1={cx}
            y1={cy}
            x2={at(i, m.R)[0]}
            y2={at(i, m.R)[1]}
          ></line>
        ))}
        {this.series.map((s, i) => (
          <path class={`cf-radar-chart__area cf-radar-chart__area--s${this.slotOf(s, i)}`} d={shape(s)} pointer-events="none"></path>
        ))}
        {this.series.map((s, k) => rows.map((r, i) => this.renderDot([at(i, radius(r.values?.[s.key] ?? 0)), this.slotOf(s, k)])))}
        {m.scale.map(({ t, shown }) =>
          shown ? (
            <text class="cf-radar-chart__tick" x={cx + RING_VALUE_START} y={cy - radius(t)} dy="0.32em" text-anchor="start" pointer-events="none">
              {m.fmtTick(t)}
            </text>
          ) : null,
        )}
        {rows.map((_, i) => this.renderLabel(m, i))}
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y="0"
          width={w}
          height={plotH}
          onPointerMove={(e: PointerEvent) => this.pick(e, cx, cy, rows.length)}
          onPointerDown={(e: PointerEvent) => this.pick(e, cx, cy, rows.length)}
        ></rect>
      </Fragment>
    );
  }

  private renderDot([[x, y], slot]: [[number, number], number]): VNode {
    return (
      <Fragment>
        <circle class="cf-radar-chart__ring-dot" cx={x} cy={y} r="6" pointer-events="none"></circle>
        <circle class={`cf-radar-chart__dot cf-radar-chart__dot--s${slot}`} cx={x} cy={y} r="4" pointer-events="none"></circle>
      </Fragment>
    );
  }

  private renderLabel(m: RadarPlot, i: number): VNode {
    const rowLines = m.lines[i] ?? [];
    const { x, first, anchor } = m.labelAt(i, m.R, rowLines.length);
    return (
      <text
        class={`cf-chart-axis__category ${i === this.active ? 'cf-chart-axis__category--active' : ''}`}
        x={x}
        y={first}
        text-anchor={anchor}
        pointer-events="none"
      >
        {rowLines.map((line, k) => (
          <tspan x={x} dy={k ? LINE : 0}>
            {line}
          </tspan>
        ))}
      </text>
    );
  }
}
