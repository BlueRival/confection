// What the stacked bar chart and the stacked column chart share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the css-elements chart axis, tooltip, data table, legend, and stacked bar chart classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import {
  GLYPH,
  VALUE_FONT,
  VALUE_GLYPH,
  bandScale,
  barPath,
  colorClass,
  formatValue,
  linearScale,
  swatchClass,
  tickFormat,
  wrapLabel,
} from '../chart.helpers';
import type { BandScale } from '../chart.helpers';
import { fitTicks, nameChars } from '../chart-parts/chart-parts';
import { nth } from '../chart-parts/chart-parts.labels';
import { AXIS_BAND, FONT, GAP, ROW, SEGMENT_PADDING, TOP, partsOf, spansOf, stackPoints } from './stacked-bar-chart.helpers';
import type { StackPart, StackPoint, StackReading, StackSeries, StackSpan } from './stacked-bar-chart.types';
import { textOf } from '../language/language';
import type { TextKey } from '../language/english';

// What renderPlot measures once and the parts of the drawing share.
interface BarPlot {
  w: number;
  left: number;
  ticks: number[];
  fmtTick: (v: number) => string;
  x: (v: number) => number;
  band: BandScale;
  plotBottom: number;
  lines: string[][];
  totalText: string[];
}

export abstract class CfStackedBarChartBase extends CfChart {
  /** The series to draw, each with its name and values. */
  @Prop() series: StackSeries[] = [];
  /** The order of the bars: total (largest first) or none (the order of the data). */
  @Prop() sort: 'total' | 'none' = 'total';
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string | undefined;
    value: number | null | undefined;
    values: Record<string, number | null | undefined>;
  }>;

  protected override kind: TextKey = 'stackedBarChart';

  // Each series keeps the color slot it names, or the slot of its position when it names none.
  protected get parts(): StackPart[] {
    return partsOf(this.series ?? []);
  }

  // The bars in display order, largest total first unless sort is "none".
  protected override get points(): StackPoint[] {
    return stackPoints(this.data ?? [], this.parts, this.sort);
  }

  /** The header of the first column when `categoryLabel` is not set. */
  protected get categoryWord(): string {
    return textOf(getElement(this), 'category');
  }

  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? this.categoryWord, ...this.parts.map((p) => p.label), textOf(getElement(this), 'total')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, ...p.segments.map((s) => formatValue(s.value, this.fmt)), formatValue(p.value, this.fmt)]);
  }

  override get height(): number {
    return TOP + this.points.length * (ROW[this.size] ?? ROW.md) + AXIS_BAND;
  }

  // The reading names every segment, then the total.
  protected override reading(i: number = this.active): StackReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    const parts = p.segments.map((s) => `${s.label} ${formatValue(s.value, this.fmt)}`).join(', ');
    return { value: `${parts}. Total ${formatValue(p.value, this.fmt)}`, label: p.label, total: formatValue(p.value, this.fmt) };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      const values = Object.fromEntries((p?.segments ?? []).map((s) => [s.key, s.value]));
      this.cfPointFocus.emit({ index: this.active, label: p?.label, value: p?.value, values });
    }
  }

  protected override renderTooltip(): VNode | null {
    const r = this.reading();
    const p = this.points[this.active];
    if (!r || !p) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{r.total}</span>
        <span class="cf-chart-tooltip__label">{textOf(this.host, 'labelTotal', { label: r.label })}</span>
        <div class="cf-stacked-bar-chart__tip">
          {p.segments.map((s) => (
            <div class="cf-stacked-bar-chart__tip-row">
              <span class={`cf-stacked-bar-chart__key cf-stacked-bar-chart__key--${colorClass(s.color)}`}></span>
              <span>{s.label}</span>
              <span class="cf-stacked-bar-chart__tip-value">{formatValue(s.value, this.fmt)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  protected override renderLegend(): VNode | null {
    const parts = this.parts;
    if (parts.length < 2) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {parts.map((p) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-legend__swatch--${swatchClass(p.color)}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{p.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get readUnit(): TextKey {
    return 'unitBar';
  }

  // Measures the drawing: the room for the names and the totals, the ticks, and the scales.
  private measureBars(w: number, pts: readonly StackPoint[]): BarPlot {
    const rowH = ROW[this.size] ?? ROW.md;
    const glyph = FONT * GLYPH;
    const totalText = pts.map((p) => formatValue(p.value, { ...this.fmt, compact: p.value >= 10000 }));
    const lines = pts.map((p) => wrapLabel(p.label, nameChars(w, glyph)));
    const left = Math.ceil(Math.max(...lines.flat().map((l) => l.length)) * glyph) + 12;
    // The total is a value label, 14 px semibold, 8 px right of the bar end, so the margin holds its width, the 8 px, and a little room (a short text is wider for its length).
    const totalW = Math.ceil(Math.max(...totalText.map((t) => t.length)) * VALUE_FONT * VALUE_GLYPH) + 12;
    const right = w - Math.max(totalW, 24);
    const ticks = fitTicks({
      max: Math.max(...pts.map((p) => p.value)),
      left,
      right,
      fmt: this.fmt,
      count: Math.max(2, Math.round((right - left) / 90)),
    });
    const x = linearScale([0, nth(ticks, -1)], [left, right]);
    const band = bandScale(pts.length, [TOP, TOP + pts.length * rowH], { padding: 0.35 });
    return { w, left, ticks, fmtTick: tickFormat(ticks, this.fmt), x, band, plotBottom: TOP + pts.length * rowH, lines, totalText };
  }

  // One part of a bar, with its value label when the label fits. A 2 px surface gap sits between touching segments: each inner edge gives up 1 px.
  private renderSegment(span: StackSpan, i: number, p: BarPlot): VNode {
    const { segment: s, from, to, index, count } = span;
    const active = i === this.active;
    const by = p.band.center(i) - p.band.mark / 2;
    const sx = p.x(from) + (index > 0 ? GAP / 2 : 0);
    const ex = p.x(to) - (index < count - 1 ? GAP / 2 : 0);
    const text = formatValue(s.value, { ...this.fmt, compact: true });
    const fits = ex - sx >= text.length * FONT * GLYPH * 1.05 + 2 * SEGMENT_PADDING;
    return (
      <Fragment>
        <path
          class={`cf-stacked-bar-chart__segment cf-stacked-bar-chart__segment--${colorClass(s.color)} ${active ? 'cf-stacked-bar-chart__segment--active' : ''}`}
          d={barPath(sx, by, ex - sx, p.band.mark, { horizontal: true, radius: index === count - 1 ? 4 : 0 })}
          pointer-events="none"
        ></path>
        {fits ? (
          <text
            class={`cf-stacked-bar-chart__segment-label cf-stacked-bar-chart__segment-label--${colorClass(s.color)}`}
            x={(sx + ex) / 2}
            y={p.band.center(i)}
            dy="0.32em"
            text-anchor="middle"
            pointer-events="none"
          >
            {text}
          </text>
        ) : null}
      </Fragment>
    );
  }

  // One bar: its hit area, the name of its category, its parts, and its total.
  private renderBar(pt: StackPoint, i: number, p: BarPlot): VNode {
    const active = i === this.active;
    const rowLines = p.lines[i] ?? [];
    if (active) {
      this.anchor = { x: p.x(pt.value), y: p.band.start(i), below: p.band.center(i) - p.band.mark / 2 + p.band.mark };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x="0"
          y={p.band.start(i)}
          width={p.w}
          height={p.band.band}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <text
          class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
          x={p.left - 10}
          y={p.band.center(i)}
          text-anchor="end"
          pointer-events="none"
        >
          {rowLines.map((line, n) => (
            <tspan x={p.left - 10} dy={n ? '1.2em' : rowLines.length > 1 ? '-0.28em' : '0.32em'}>
              {line}
            </tspan>
          ))}
        </text>
        {spansOf(pt).map((span) => this.renderSegment(span, i, p))}
        <text class="cf-chart-axis__value" x={p.x(pt.value) + 8} y={p.band.center(i)} dy="0.32em" pointer-events="none">
          {p.totalText[i]}
        </text>
      </Fragment>
    );
  }

  protected override renderPlot(w: number, _plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const p = this.measureBars(w, pts);
    return (
      <Fragment>
        {p.ticks.map((t) => (
          <Fragment>
            <line
              class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
              x1={Math.round(p.x(t)) + 0.5}
              x2={Math.round(p.x(t)) + 0.5}
              y1={TOP}
              y2={p.plotBottom}
            ></line>
            <text class="cf-chart-axis__tick" x={p.x(t)} y={p.plotBottom + 18} text-anchor="middle">
              {p.fmtTick(t)}
            </text>
          </Fragment>
        ))}
        {pts.map((pt, i) => this.renderBar(pt, i, p))}
      </Fragment>
    );
  }
}
