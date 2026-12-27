// What the burn-down chart and the burn-up chart share: a line chart with an ideal line. It is in a file of its own because Stencil reads the settings
// of a base class only through an import. A subclass sets `prefix` (its CSS class prefix), `kind`, and `lines`: [{ key, label, type: 'actual' | 'ideal',
// slot, values }], with `values` aligned to `data` and `null` where a date has no value yet. Renders the css-elements chart axis, tooltip, data table,
// legend, and burn chart classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { GLYPH, formatValue, linearScale, niceTicks, tickFormat } from '../chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../chart.helpers';
import { textsOfNotes } from '../chart-notes';
import type { DateNote } from '../chart-notes';
import { chartAnnotation, dateAxisLabels, tickColumn, time, valueBox } from '../chart-parts/chart-parts';
import { dateFormat } from '../language/formats';
import { nth } from '../chart-parts/chart-parts.labels';
import { FONT, burnPath, burnRuns, idealValues, labelEnds, lastEnd } from './burn-chart.helpers';
import type { BurnFrame, BurnLine } from './burn-chart.types';
import { textOf } from '../language/language';

export abstract class CfBurnChartBase extends CfChart {
  /** The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English. */
  @Prop() dateLabel?: string;
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: DateNote[] = [];

  /** When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    date: string | undefined;
    values: Record<string, number | null | undefined>;
  }>;

  // The prefix of the CSS classes of the marks.
  protected abstract get prefix(): string;
  protected get dates(): ChartRow[] {
    return this.data ?? [];
  }
  protected abstract get lines(): BurnLine[];

  // An ideal line moves in equal steps on each weekday and stays level on Saturday and Sunday.
  protected ideal(from: number, to: number): number[] {
    return idealValues(
      this.dates.map((d) => time(d.date)),
      from,
      to,
    );
  }

  protected override get points(): ChartPoint[] {
    return this.dates.map((d) => ({ label: dateFormat(this.language, 'long').format(time(d.date)), value: null }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.dates, (note, { date }) => note.date === date);
  }
  protected override get tableColumns(): string[] {
    return [this.dateLabel ?? textOf(getElement(this), 'date'), ...this.lines.map((l) => l.label)];
  }
  protected override get tableRows(): string[][] {
    return this.dates.map((d, i) => [
      dateFormat(this.language, 'long').format(time(d.date)),
      ...this.lines.map((l) => formatValue(l.values[i], this.fmt)),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const d = this.dates[i];
    if (!d) {
      return null;
    }
    return {
      value: this.lines.map((l) => `${l.label} ${formatValue(l.values[i], this.fmt)}`).join(', '),
      label: dateFormat(this.language, 'long').format(time(d.date)),
    };
  }

  override componentDidRender(): void {
    // The tooltip sits beside the crosshair at the top of the plot, so it never covers the lines being read.
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.cf-chart-tooltip');
    if (tip && this.anchor) {
      const plot = root?.querySelector('[part="plot"]');
      const total = plot?.clientWidth ?? this.width;
      const gap = 14;
      const right = this.anchor.x + gap + tip.offsetWidth <= total;
      tip.style.setProperty('inset-inline-start', `${right ? this.anchor.x + gap : Math.max(0, this.anchor.x - gap - tip.offsetWidth)}px`);
      tip.style.setProperty('inset-block-start', `${this.anchor.y}px`);
    }
    if (this.activeChanged() && this.active >= 0) {
      const d = this.dates[this.active];
      const values = Object.fromEntries(this.lines.map((l) => [l.key, l.values[this.active]]));
      this.cfPointFocus.emit({ index: this.active, date: d?.date, values });
    }
  }

  // The nearest date to a pointer position becomes the active reading.
  private pick(event: PointerEvent, xs: readonly number[]): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl || !xs.length) {
      return;
    }
    const x = event.clientX - svgEl.getBoundingClientRect().left;
    let best = 0;
    xs.forEach((px, i) => {
      if (Math.abs(px - x) < Math.abs(nth(xs, best) - x)) {
        best = i;
      }
    });
    if (best !== this.active) {
      this.active = best;
    }
  }

  protected override renderLegend(): VNode {
    const p = this.prefix;
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'lines')}>
        {this.lines.map((l) => (
          <li class="cf-legend__item">
            <span
              class={`cf-legend__swatch cf-legend__swatch--line ${l.type === 'ideal' ? `${p}__swatch--ideal` : `cf-legend__swatch--${l.slot}`}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{l.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const d = this.dates[this.active];
    if (!d) {
      return null;
    }
    const p = this.prefix;
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{dateFormat(this.language, 'long').format(time(d.date))}</span>
        {this.lines.map((l) => (
          <div class={`${p}__tooltip-row`}>
            <span class={`cf-chart-tooltip__key ${l.type === 'ideal' ? `${p}__key--ideal` : `${p}__key--s${l.slot}`}`}></span>
            <span class="cf-chart-tooltip__value">{formatValue(l.values[this.active], this.fmt)}</span>
            <span class="cf-chart-tooltip__label">{l.label}</span>
          </div>
        ))}
        {this.renderNoteLine()}
      </div>
    );
  }

  // The text of an end label.
  private labelOf(v: number): string {
    return formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
  }

  // Measures the drawing: the ticks, the room at the sides, and the pixel of every date and value. Null when there is nothing to draw.
  private measure(w: number, plotH: number): BurnFrame | null {
    const dates = this.dates;
    const lines = this.lines;
    if (dates.length < 2 || !lines.length) {
      return null;
    }
    const ts = dates.map((d) => time(d.date));
    const all = lines.flatMap((l) => l.values).filter((v): v is number => typeof v === 'number');
    const ticks = niceTicks(0, Math.max(1, ...all), Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const left = tickColumn(ticks, fmtTick);
    const labelOf = (v: number): string => this.labelOf(v);
    const actual = lines.filter((l) => l.type !== 'ideal');
    const ends = actual.flatMap((l) => {
      const end = lastEnd(l.values);
      return end ? [{ l, end }] : [];
    });
    const right = Math.max(40, Math.ceil(Math.max(0, ...ends.map((e) => labelOf(e.end.v).length)) * FONT * GLYPH) + 24);
    const top = 16;
    const bottom = 32;
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, top]);
    const xMin = nth(ts, 0);
    const xMax = nth(ts, -1);
    const x = (t: number): number => left + 8 + ((t - xMin) / (xMax - xMin || 1)) * (w - right - left - 8);
    const xs = ts.map(x);
    const base = y(nth(ticks, 0));
    const labelled = labelEnds(ends, {
      xs,
      y,
      labelOf,
      paths: lines.flatMap((l) => burnRuns(l, xs, y)),
      bounds: { x0: left, y0: 0, x1: w, y1: base },
    });
    return { prefix: this.prefix, w, plotH, left, right, top, bottom, base, ts, xs, x, y, ticks, fmtTick, lines, actual, labelled };
  }

  private renderTicks(f: BurnFrame): VNode[] {
    return f.ticks.map((t) => (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={f.left}
          x2={f.w - f.right + 8}
          y1={Math.round(f.y(t)) + 0.5}
          y2={Math.round(f.y(t)) + 0.5}
        ></line>
        <text class="cf-chart-axis__tick" x={f.left - 8} y={f.y(t)} dy="0.32em" text-anchor="end">
          {f.fmtTick(t)}
        </text>
      </Fragment>
    ));
  }

  private renderDates(f: BurnFrame): VNode[] {
    const labels = dateAxisLabels({
      ts: f.ts,
      room: f.w - f.right - f.left,
      x: f.x,
      text: (t) => dateFormat(this.language, 'short').format(t),
      start: f.left,
      y: f.plotH - f.bottom + 20,
    });
    return labels.map(({ text, x: lx, anchor }) => (
      <text class="cf-chart-axis__category" x={lx} y={f.plotH - f.bottom + 20} text-anchor={anchor}>
        {text}
      </text>
    ));
  }

  // The ring and dot of a line at the pixel (cx, cy).
  private renderDot(l: BurnLine, cx: number, cy: number, p: string): VNode {
    return (
      <Fragment>
        <circle class={`${p}__ring`} cx={cx} cy={cy} r="6"></circle>
        <circle class={`${p}__dot ${p}__dot--s${l.slot}`} cx={cx} cy={cy} r="4"></circle>
      </Fragment>
    );
  }

  private renderEnds(f: BurnFrame): VNode[] {
    return f.labelled.map(({ l, end, ly, place }) => (
      <Fragment>
        {this.renderDot(l, nth(f.xs, end.i), ly, f.prefix)}
        {place ? (
          <text class="cf-chart-axis__value" x={place.x} y={place.y} text-anchor={place.anchor} pointer-events="none">
            {this.labelOf(end.v)}
          </text>
        ) : null}
      </Fragment>
    ));
  }

  private renderActive(f: BurnFrame): VNode[] {
    return f.actual
      .map((l) => {
        const v = l.values[this.active];
        return typeof v === 'number' ? this.renderDot(l, nth(f.xs, this.active), f.y(v), f.prefix) : null;
      })
      .filter((node): node is VNode => node !== null);
  }

  // A note at a date, on the line of its series, or else on the first line that is not the ideal one. Its box keeps clear of the lines and of their labels.
  private renderAnnotation(a: DateNote, f: BurnFrame): VNode | null {
    const i = this.dates.findIndex((d) => d.date === a.date);
    const v = (f.lines.find((l) => l.key === a.series) ?? f.actual[0])?.values[i];
    if (typeof v !== 'number') {
      return null;
    }
    const avoid = f.lines.flatMap((l) => l.values.flatMap((value, n) => (typeof value === 'number' ? [[nth(f.xs, n), f.y(value), 2] as const] : [])));
    const taken = f.labelled.flatMap(({ end, place }) => (place ? [valueBox({ ...place, text: this.labelOf(end.v) })] : []));
    return chartAnnotation({ x: nth(f.xs, i), y: f.y(v), text: a.text, bounds: [f.left, 0, f.w, f.base], avoid, taken });
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const f = this.measure(w, plotH);
    if (!f) {
      return null;
    }
    const p = f.prefix;
    if (this.active >= 0) {
      this.anchor = { x: nth(f.xs, this.active), y: f.top };
    }
    const hit = Math.round(nth(f.xs, this.active)) + 0.5;
    return (
      <Fragment>
        {this.renderTicks(f)}
        {this.renderDates(f)}
        {this.active >= 0 ? <line class={`${p}__crosshair`} x1={hit} x2={hit} y1={f.top} y2={f.base}></line> : null}
        {f.lines.map((l) => (
          <path class={`${p}__line ${l.type === 'ideal' ? `${p}__line--ideal` : `${p}__line--s${l.slot}`}`} d={burnPath(l, f.xs, f.y)}></path>
        ))}
        {this.renderEnds(f)}
        {this.active >= 0 ? this.renderActive(f) : null}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, f))}</g>
        <rect
          class="cf-chart-axis__hit"
          x={f.left}
          y={f.top}
          width={Math.max(0, f.w - f.right - f.left + 8)}
          height={f.base - f.top}
          onPointerMove={(e: PointerEvent) => this.pick(e, f.xs)}
          onPointerDown={(e: PointerEvent) => this.pick(e, f.xs)}
        ></rect>
      </Fragment>
    );
  }
}
