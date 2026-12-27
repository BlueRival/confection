// What the combo chart and the throughput chart share: bars and lines on one value scale. It is in a file of its own because Stencil reads the
// settings of a base class only through an import. A subclass sets `prefix` (its CSS class prefix), `kind`, and may replace `seriesList`, `rows`,
// `axisText`, and `longText`. Renders the css-elements chart axis, tooltip, data table, legend, and combo chart classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { VALUE_FONT, VALUE_GLYPH, bandScale, barBox, barPath, formatValue, linearScale, niceTicks, tickFormat } from '../chart.helpers';
import type { ChartPoint, ChartReading } from '../chart.helpers';
import { holdOfBar, textsOfNotes } from '../chart-notes';
import type { CategoryNote } from '../chart-notes';
import type { Box } from '../chart-parts/chart-parts.labels';
import {
  chartAnnotation,
  AXIS_GLYPH,
  endLabel,
  keepClear,
  labelBox,
  spreadLabels,
  textWidth,
  thinEvery,
  tickColumn,
  valueBox,
  valueRow,
} from '../chart-parts/chart-parts';
import { BAR_GAP, FEW_BARS, FONT, lastOf, partsOf, pathText, pathsOf, valueOf } from './combo-chart.helpers';
import type { BarLineFrame, BarLinePart, BarLineRow, BarLineSeries } from './combo-chart.types';
import { textOf } from '../language/language';
import type { Printable } from '../printable';

// A place on a line that the notes keep clear of: x, y, and the distance around it.
type LinePoint = readonly [number, number, number];

export abstract class CfBarLineChartBase extends CfChart {
  /** The series to draw, each with its name and values. */
  @Prop() series: BarLineSeries[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: CategoryNote[] = [];
  /** The name of the category column in the table of the data. Without it, the text `period` of the language of the page: "Period" in English. */
  @Prop() categoryLabel?: string;

  /** When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string | undefined;
    values: Readonly<Record<string, number | null | undefined>> | undefined;
  }>;

  // The prefix of the CSS classes of the marks.
  protected get prefix(): string {
    return 'cf-combo-chart';
  }
  // [{ key, label, type: 'bar' | 'line', slot }]. A series takes the slot it names, or the slot of its position.
  protected get seriesList(): BarLinePart[] {
    return partsOf(this.series ?? []);
  }
  // [{ label, values: { key: number } }]
  protected get rows(): BarLineRow[] {
    return (this.data ?? []).map((d) => ({ label: d.label ?? '', values: d.values }));
  }
  protected axisText(label: Printable): string {
    return String(label);
  }
  protected longText(label: Printable): string {
    return String(label);
  }

  protected override get points(): ChartPoint[] {
    return this.rows.map((r) => ({ label: this.longText(r.label), value: null }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.rows, (note, { label }) => note.label === label);
  }
  /** The header of the first column when `categoryLabel` is not set. */
  protected get categoryWord(): string {
    return textOf(getElement(this), 'period');
  }

  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? this.categoryWord, ...this.seriesList.map((s) => s.label)];
  }
  protected override get tableRows(): string[][] {
    return this.rows.map((r) => [this.longText(r.label), ...this.seriesList.map((s) => formatValue(r.values?.[s.key] ?? null, this.fmt))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const r = this.rows[i];
    if (!r) {
      return null;
    }
    return {
      value: this.seriesList.map((s) => `${s.label} ${formatValue(r.values?.[s.key] ?? null, this.fmt)}`).join(', '),
      label: this.longText(r.label),
    };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const r = this.rows[this.active];
      this.cfPointFocus.emit({ index: this.active, label: r?.label, values: r?.values });
    }
  }

  protected override renderLegend(): VNode | null {
    if (this.seriesList.length < 2) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {this.seriesList.map((s) => (
          <li class="cf-legend__item">
            <span
              class={`cf-legend__swatch ${s.type === 'line' ? 'cf-legend__swatch--line' : ''} cf-legend__swatch--${s.slot}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const r = this.rows[this.active];
    if (!r) {
      return null;
    }
    const p = this.prefix;
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{this.longText(r.label)}</span>
        {this.seriesList.map((s) => (
          <div class={`${p}__tooltip-row`}>
            <span class={`cf-chart-tooltip__key ${p}__key ${p}__key--${s.type} ${p}__key--s${s.slot}`}></span>
            <span class="cf-chart-tooltip__value">{formatValue(r.values?.[s.key] ?? null, this.fmt)}</span>
            <span class="cf-chart-tooltip__label">{s.label}</span>
          </div>
        ))}
        {this.renderNoteLine()}
      </div>
    );
  }

  // The bar value labels that stay: on every bar when there are few and one bar series, otherwise on the highest bar only. The highest bars come first. A value
  // label that would touch another label or a line is left out; the tooltip and the table of the data carry the value.
  private keptBarLabels(
    f: BarLineFrame,
    rows: readonly BarLineRow[],
    linePaths: readonly (readonly [number, number][][])[],
    endBoxes: ReturnType<typeof valueBox>[],
  ): Set<number> {
    const { barValues, x, y, ticks, fmtTick, left, labelOf } = f;
    const present = barValues.filter((v): v is number => v !== null);
    const maxBar = present.length ? Math.max(...present) : null;
    const wanted = rows
      .map((_, i) => i)
      .filter((i) => barValues[i] !== null && (rows.length <= FEW_BARS || barValues[i] === maxBar))
      .toSorted((a, b) => Math.abs(barValues[b] ?? 0) - Math.abs(barValues[a] ?? 0));
    const wantedBoxes = wanted.map((i) => {
      const v = barValues[i] ?? 0;
      return valueBox({ x: x.center(i), y: v >= 0 ? y(v) - 6 : y(v) + 16, text: labelOf(v), anchor: 'middle' });
    });
    // The tick labels of the value axis are labels too, and a value label never touches one.
    const tickBoxes = ticks.map((t) =>
      labelBox({ x: left - 8, y: y(t) + 0.32 * FONT, text: fmtTick(t), size: FONT, glyph: AXIS_GLYPH, anchor: 'end' }),
    );
    const clear = keepClear(wantedBoxes, { paths: linePaths.flat(), taken: [...endBoxes, ...tickBoxes] });
    return new Set(wanted.filter((_, n) => clear[n]));
  }

  // Measures the drawing: the ticks, the room at the sides, the scales, the ends of the lines with their labels, and the bar values that stay. Null when there is nothing to draw.
  private measure(w: number, plotH: number): BarLineFrame | null {
    const rows = this.rows;
    const list = this.seriesList;
    if (!rows.length || !list.length) {
      return null;
    }
    const bars = list.filter((s) => s.type === 'bar');
    const lines = list.filter((s) => s.type === 'line');
    const all = rows.flatMap((r) => list.map((s) => valueOf(r, s))).filter((v): v is number => v !== null);
    if (!all.length) {
      return null;
    }
    const ticks = niceTicks(Math.min(0, ...all), Math.max(0, ...all), Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const labelOf = (v: number): string => formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    const left = tickColumn(ticks, fmtTick);
    const ends = lines.flatMap((s) => {
      const end = lastOf(rows, s);
      return end ? [{ s, end }] : [];
    });
    const right = ends.length ? Math.ceil(Math.max(...ends.map((e) => labelOf(e.end.v).length)) * VALUE_FONT * VALUE_GLYPH) + 14 : 4;
    const top = 28;
    const bottom = 34;
    const y = linearScale([ticks[0] ?? 0, ticks.at(-1) ?? 0], [plotH - bottom, top]);
    const x = bandScale(rows.length, [left, w - right], { padding: 0.3, maxMark: 24 * Math.max(1, bars.length) });
    const markW = Math.min(24, (x.mark - BAR_GAP * (bars.length - 1)) / Math.max(1, bars.length));
    const groupW = markW * bars.length + BAR_GAP * Math.max(0, bars.length - 1);
    const endOffset = Math.max(12, groupW / 2 + 8);
    const endYs = spreadLabels(
      ends.map(({ end }) => y(end.v)),
      { gap: valueRow, lo: top, hi: plotH - bottom },
    );
    const single = bars.length === 1 ? bars[0] : undefined;
    const f: BarLineFrame = {
      prefix: this.prefix,
      w,
      plotH,
      left,
      right,
      top,
      bottom,
      ticks,
      fmtTick,
      labelOf,
      x,
      y,
      bars,
      lines,
      ends,
      endYs,
      endOffset,
      markW,
      groupW,
      every: thinEvery(
        rows.map((r) => textWidth(this.axisText(r.label), FONT, AXIS_GLYPH)),
        x.band,
      ),
      barValues: rows.map((r) => (single ? valueOf(r, single) : null)),
      barLabels: new Set<number>(),
    };
    const endBoxes = ends.map(({ end }, n) =>
      valueBox({ x: x.center(end.i) + endOffset, y: (endYs[n] ?? 0) + 0.32 * VALUE_FONT, text: labelOf(end.v) }),
    );
    const linePaths = lines.map((s) => pathsOf(rows, s, (i) => x.center(i), y));
    return { ...f, barLabels: this.keptBarLabels(f, rows, linePaths, endBoxes) };
  }

  // The middle of bar `n` of category `i`.
  private barCenter(f: BarLineFrame, i: number, n: number): number {
    return f.x.center(i) - f.groupW / 2 + n * (f.markW + BAR_GAP) + f.markW / 2;
  }

  // A note at a category, on its bar or its line: that of the series it names, or else of the first series with a value.
  private renderAnnotation(a: CategoryNote, f: BarLineFrame, avoid: readonly LinePoint[], taken: readonly Box[]): VNode | null {
    const i = this.rows.findIndex((row) => row.label === a.label);
    const row = this.rows[i];
    const s = row && [...f.bars, ...f.lines].find((one) => (a.series === undefined || one.key === a.series) && valueOf(row, one) !== null);
    if (!row || !s) {
      return null;
    }
    const end = f.y(valueOf(row, s) ?? 0);
    const n = f.bars.indexOf(s);
    const at = n < 0 ? { x: f.x.center(i), y: end } : { x: this.barCenter(f, i, n), y: holdOfBar(f.y(0), end) };
    return chartAnnotation({ ...at, text: a.text, bounds: [f.left, 0, f.w, f.plotH - f.bottom], avoid, taken });
  }

  // The notes keep clear of the bars, the lines, and the values that show.
  private renderAnnotations(rows: readonly BarLineRow[], f: BarLineFrame): VNode {
    const bars = rows.flatMap((row, i) =>
      f.bars.flatMap((s, n) => {
        const v = valueOf(row, s);
        return v === null ? [] : [barBox({ center: this.barCenter(f, i, n), mark: f.markW, zero: f.y(0), end: f.y(v) })];
      }),
    );
    const values = [...f.barLabels].map((i) => {
      const v = f.barValues[i] ?? 0;
      return valueBox({ x: f.x.center(i), y: v >= 0 ? f.y(v) - 6 : f.y(v) + 16, text: f.labelOf(v), anchor: 'middle' });
    });
    const ends = f.ends.map(({ end }, n) =>
      valueBox({ x: f.x.center(end.i) + f.endOffset, y: (f.endYs[n] ?? 0) + 0.32 * VALUE_FONT, text: f.labelOf(end.v) }),
    );
    const points = f.lines.flatMap((s) => pathsOf(rows, s, (i) => f.x.center(i), f.y).flat()).map(([x, y]): LinePoint => [x, y, 2]);
    return <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, f, points, [...bars, ...values, ...ends]))}</g>;
  }

  private renderBar(s: BarLinePart, n: number, r: BarLineRow, i: number, active: boolean, f: BarLineFrame): VNode | null {
    const v = valueOf(r, s);
    if (v === null) {
      return null;
    }
    const p = f.prefix;
    const zero = f.y(0);
    const boxX = f.x.center(i) - f.groupW / 2 + n * (f.markW + BAR_GAP);
    return (
      <path
        class={`${p}__bar ${p}__bar--s${s.slot} ${active ? `${p}__bar--active` : ''}`}
        d={barPath(boxX, Math.min(f.y(v), zero), f.markW, Math.abs(zero - f.y(v)), { down: v < 0 })}
        pointer-events="none"
      ></path>
    );
  }

  // One category: its hit area, its bars, the value of its bar, and its name on the axis.
  private renderRow(r: BarLineRow, i: number, f: BarLineFrame): VNode {
    const active = i === this.active;
    const p = f.prefix;
    const bv = f.barValues[i] ?? 0;
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={f.x.start(i)}
          y={f.top - 4}
          width={f.x.band}
          height={f.plotH - f.bottom - f.top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {f.bars.map((s, n) => this.renderBar(s, n, r, i, active, f))}
        {f.barLabels.has(i) ? (
          <text
            class={`cf-chart-axis__value ${p}__value`}
            x={f.x.center(i)}
            y={bv >= 0 ? f.y(bv) - 6 : f.y(bv) + 16}
            text-anchor="middle"
            pointer-events="none"
          >
            {f.labelOf(bv)}
          </text>
        ) : null}
        {i % f.every === 0 ? (
          <text
            class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
            x={f.x.center(i)}
            y={f.plotH - f.bottom + 20}
            text-anchor="middle"
            pointer-events="none"
          >
            {this.axisText(r.label)}
          </text>
        ) : null}
      </Fragment>
    );
  }

  // The ring and dot of a line at category `i`, value `v`.
  private renderDot(s: BarLinePart, i: number, v: number, f: BarLineFrame): VNode {
    const p = f.prefix;
    return (
      <Fragment>
        <circle class={`${p}__ring`} cx={f.x.center(i)} cy={f.y(v)} r="6" pointer-events="none"></circle>
        <circle class={`${p}__dot ${p}__dot--s${s.slot}`} cx={f.x.center(i)} cy={f.y(v)} r="4" pointer-events="none"></circle>
      </Fragment>
    );
  }

  // The lines, the rings and dots at their ends, and the end labels.
  private renderLines(rows: readonly BarLineRow[], f: BarLineFrame): VNode {
    const p = f.prefix;
    return (
      <Fragment>
        {f.lines.map((s) => (
          <path class={`${p}__line ${p}__line--s${s.slot}`} d={pathText(pathsOf(rows, s, (i) => f.x.center(i), f.y))} pointer-events="none"></path>
        ))}
        {f.ends.map(({ end }) => (
          <circle class={`${p}__ring`} cx={f.x.center(end.i)} cy={f.y(end.v)} r="6" pointer-events="none"></circle>
        ))}
        {f.ends.map(({ s, end }) => (
          <circle class={`${p}__dot ${p}__dot--s${s.slot}`} cx={f.x.center(end.i)} cy={f.y(end.v)} r="4" pointer-events="none"></circle>
        ))}
        {f.ends.map(({ end }, n) =>
          endLabel({
            x: f.x.center(end.i),
            y: f.y(end.v),
            labelY: f.endYs[n] ?? 0,
            text: f.labelOf(end.v),
            offset: f.endOffset,
            className: `cf-chart-axis__value ${p}__value`,
          }),
        )}
      </Fragment>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const f = this.measure(w, plotH);
    if (!f) {
      return null;
    }
    const rows = this.rows;
    const list = this.seriesList;
    const activeRow = this.active >= 0 ? rows[this.active] : undefined;
    if (activeRow) {
      const tops = list
        .map((s) => valueOf(activeRow, s))
        .filter((v): v is number => v !== null)
        .map((v) => f.y(v));
      this.anchor = { x: f.x.center(this.active), y: Math.min(...tops) - (f.barLabels.has(this.active) ? 22 : 0) };
    }
    return (
      <Fragment>
        {f.ticks.map((t) => (
          <Fragment>
            <line
              class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
              x1={f.left}
              x2={w - f.right}
              y1={Math.round(f.y(t)) + 0.5}
              y2={Math.round(f.y(t)) + 0.5}
            ></line>
            <text class="cf-chart-axis__tick" x={f.left - 8} y={f.y(t)} dy="0.32em" text-anchor="end">
              {f.fmtTick(t)}
            </text>
          </Fragment>
        ))}
        {rows.map((r, i) => this.renderRow(r, i, f))}
        {this.renderLines(rows, f)}
        {activeRow
          ? f.lines.map((s) => {
              const v = valueOf(activeRow, s);
              return v === null ? null : this.renderDot(s, this.active, v, f);
            })
          : null}
        {this.renderAnnotations(rows, f)}
      </Fragment>
    );
  }
}
