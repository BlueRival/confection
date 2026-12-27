// Implements components/gauge/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and gauge classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { applyDefaults } from '../../../shared/defaults';
import { TOP, GAP, toneNamed } from './gauge.helpers';
import { EDGE_SPACE, layoutOf } from './gauge.layout';
import type { GaugeLayout } from './gauge.layout';
import type { GaugeBand, GaugeDial } from './gauge.types';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { bands: [] as GaugeBand[] };

/**
 * A semicircular dial that shows one value against ranges. `value` is the number, `min` and `max` set the ends of the
 * dial, and `bands` is [{ from, to, label, tone }] where `tone` is good, caution, bad, or neutral. The bands should cover
 * the whole range from `min` to `max`.
 *
 * @fires cf-point-focus - When the value or a band becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The bands, each with its range.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-gauge',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'gauge.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'gauge.host.css',
  ],
  shadow: true,
})
export class CfGauge extends CfChart {
  @Element() host!: HTMLElement;

  /** The number the dial shows, between the lowest and the highest value. */
  @Prop() value = 0;
  /** The lowest value, the start of the dial. */
  @Prop() min = 0;
  /** The highest value, the end of the dial. */
  @Prop() max = 100;
  /** The named ranges of the dial, each with a start, an end, a label, and a tone. */
  @Prop({ mutable: true }) bands: GaugeBand[] = [];

  /** When the value or a band becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string | undefined;
    value: number | undefined;
  }>;

  protected override kind: TextKey = 'gauge';

  override componentWillRender(): void {
    applyDefaults<CfGauge>(this, DEFAULTS);
    super.componentWillRender();
  }

  // The places of the parts in the width there is. Before the width is known they are those of the size: the most the dial can be, so the plot area
  // reserves it from the first render.
  private get layout(): GaugeLayout {
    return layoutOf({
      width: this.width,
      size: this.size,
      edges: this.edges.map((v) => ({ text: this.text(v), angle: this.angleOf(v), end: v === this.min || v === this.max })),
      reading: this.text(this.value),
      name: this.banded ? this.current.label : undefined,
    });
  }
  override get height(): number {
    return this.layout.height;
  }

  // Where the bands start and end, from low to high.
  private get edges(): number[] {
    return [...new Set([this.min, ...this.ranges.flatMap((b) => [b.from, b.to]), this.max])].toSorted((a, b) => a - b);
  }

  private angleOf(v: number): number {
    const span = this.max - this.min || 1;
    return Math.PI * (1 - (Math.min(this.max, Math.max(this.min, v)) - this.min) / span);
  }

  private get ranges(): GaugeBand[] {
    const list: readonly GaugeBand[] = (this.bands ?? []).length
      ? this.bands
      : [{ from: this.min, to: this.max, label: textOf(this.host, 'range'), tone: 'neutral' }];
    return list.map((b) => ({ ...b, tone: toneNamed(b.tone) }));
  }

  // Whether the page gave bands. Without them the dial is one range, and the text names no band.
  private get banded(): boolean {
    return (this.bands ?? []).length > 0;
  }

  // The name of a band in the text, or of the whole range when there are no bands.
  private nameOf(b: GaugeBand): string {
    return this.banded ? textOf(this.host, 'namedBand', { label: b.label }) : b.label;
  }

  // The band that holds the value. A value on the edge of two bands belongs to the higher one.
  private get current(): GaugeBand {
    const r = this.ranges;
    return r.findLast((b) => this.value >= b.from) ?? r[0] ?? { from: this.min, to: this.max, label: textOf(this.host, 'range'), tone: 'neutral' };
  }

  private rangeText(b: GaugeBand): string {
    return textOf(this.host, 'fromTo', { from: formatValue(b.from, this.fmt), to: formatValue(b.to, this.fmt) });
  }

  // The value first, then each band from low to high.
  protected override get points(): ChartPoint[] {
    return [{ label: textOf(this.host, 'currentValue'), value: this.value }, ...this.ranges.map((b) => ({ label: this.nameOf(b), value: b.from }))];
  }

  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'item'), textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    const value = formatValue(this.value, this.fmt);
    return [
      [textOf(this.host, 'currentValue'), this.banded ? `${value}, ${this.current.label}` : value],
      ...this.ranges.map((b) => [this.nameOf(b), this.rangeText(b)]),
    ];
  }

  protected override reading(i: number = this.active): ChartReading | null {
    if (i < 0 || i >= this.points.length) {
      return null;
    }
    if (i === 0) {
      return {
        value: formatValue(this.value, this.fmt),
        label: this.banded ? textOf(this.host, 'currentValueInBand', { band: this.current.label }) : textOf(this.host, 'currentValue'),
      };
    }
    const b = this.ranges[i - 1];
    return b ? { value: this.rangeText(b), label: this.nameOf(b) } : null;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const r = this.reading();
      const value = this.active === 0 ? this.value : this.ranges[this.active - 1]?.from;
      this.cfPointFocus.emit({ index: this.active, label: r?.label, value });
    }
  }

  protected override renderLegend(): VNode | null {
    const r = this.ranges;
    if (r.length < 2) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'bands')}>
        {r.map((b) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-gauge__key--${b.tone}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{b.label}</span>
            <span class="cf-legend__value">{this.rangeText(b)}</span>
          </li>
        ))}
      </ul>
    );
  }

  private dial(w: number, { radius, thickness }: GaugeLayout): GaugeDial {
    const cx = w / 2;
    const cy = TOP + radius;
    return {
      radius,
      thickness,
      cx,
      cy,
      mid: radius - thickness / 2,
      angle: (v) => this.angleOf(v),
      at: (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)],
    };
  }

  private text(v: number): string {
    return formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
  }

  protected override renderPlot(w: number): VNode {
    const { layout } = this;
    const d = this.dial(w, layout);
    const ranges = this.ranges;
    const [mx, my] = d.at(d.mid, d.angle(this.value));
    this.placeAnchor(d, ranges, mx, my);
    return (
      <Fragment>
        {ranges.map((b, i) => this.renderBand(d, ranges, b, i))}
        {/* The ends sit under the ends of the arc, the others outside the arc. */}
        {this.edges.map((v) => this.renderEdge(d, v))}
        {this.renderReading(d, layout)}
        <circle
          class="cf-gauge__marker-ring"
          cx={mx}
          cy={my}
          r="8"
          onPointerEnter={() => {
            this.active = 0;
          }}
        ></circle>
        <circle class="cf-gauge__marker" cx={mx} cy={my} r="6" pointer-events="none"></circle>
      </Fragment>
    );
  }

  // The number, and the name of its band.
  private renderReading({ cx, cy }: GaugeDial, { readingSize, readingUp, nameUp }: GaugeLayout): VNode {
    const style = readingSize === undefined ? {} : { fontSize: `${readingSize}px` };
    return (
      <Fragment>
        <text class="cf-gauge__reading" style={style} x={cx} y={cy - readingUp} text-anchor="middle" pointer-events="none">
          {this.text(this.value)}
        </text>
        {this.banded && (
          <text class="cf-gauge__band-name" x={cx} y={cy - nameUp} text-anchor="middle" pointer-events="none">
            {this.current.label}
          </text>
        )}
      </Fragment>
    );
  }

  private placeAnchor(d: GaugeDial, ranges: GaugeBand[], mx: number, my: number): void {
    if (this.active === 0) {
      this.anchor = { x: mx, y: my - 8 };
    } else if (this.active > 0) {
      const b = ranges[this.active - 1];
      if (b) {
        const [boxX, by] = d.at(d.radius, (d.angle(b.from) + d.angle(b.to)) / 2);
        this.anchor = { x: boxX, y: by };
      }
    }
  }

  // Each band is an annular sector. The 2 px gap between touching bands is cut from both bands.
  private renderBand(d: GaugeDial, ranges: GaugeBand[], b: GaugeBand, i: number): VNode {
    const R = d.radius;
    const inner = R - d.thickness;
    const gapAngle = GAP / 2 / ((R + inner) / 2);
    const pt = (r: number, a: number): string =>
      d
        .at(r, a)
        .map((n) => n.toFixed(2))
        .join(',');
    const a0 = d.angle(b.from) - (i > 0 ? gapAngle : 0);
    const a1 = d.angle(b.to) + (i < ranges.length - 1 ? gapAngle : 0);
    const path = `M${pt(R, a0)}A${R},${R} 0 0 1 ${pt(R, a1)}L${pt(inner, a1)}A${inner},${inner} 0 0 0 ${pt(inner, a0)}Z`;
    return (
      <path
        class={`cf-gauge__band cf-gauge__band--${b.tone} ${this.active === i + 1 ? 'cf-gauge__band--active' : ''}`}
        d={path}
        onPointerEnter={() => {
          this.active = i + 1;
        }}
      ></path>
    );
  }

  private renderEdge(d: GaugeDial, v: number): VNode {
    const a = d.angle(v);
    const end = v === this.min || v === this.max;
    const [x, y] = end ? [d.cx + (v === this.min ? -1 : 1) * d.mid, d.cy + 18] : d.at(d.radius + EDGE_SPACE, a);
    const c = Math.cos(a);
    const anchor = end ? 'middle' : c > 0.25 ? 'start' : c < -0.25 ? 'end' : 'middle';
    return (
      <text class="cf-chart-axis__tick" x={x} y={end ? y : y - (Math.abs(c) < 0.25 ? 2 : -4)} text-anchor={anchor}>
        {this.text(v)}
      </text>
    );
  }
}
