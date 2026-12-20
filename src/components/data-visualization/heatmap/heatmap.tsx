// Implements components/heatmap/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data table,
// and heatmap classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue, wrapLabel, GLYPH } from '../../../shared/chart.helpers';
import { gridIndex, textWidth, thinEvery, LABEL_GAP, AXIS_GLYPH } from '../../../shared/chart-parts/chart-parts';
import { FONT, GAP, HEADER, ROW, scaleNameOf, stepOf } from './heatmap.helpers';
import type { HeatLayout, HeatLine, HeatPoint } from './heatmap.types';
import type { InfoScale } from '../../../generated/values';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A grid whose cells are tinted by value, such as spend for each account in each month. `rows` and `columns` are
 * [{ key, label, short }]. `data` is [{ row, column, value }] by key; a pair with no item is an empty cell. The color
 * comes from a 9-step sequential scale (`scale`: blue, the scale of the info color, or red). The value shows in a cell when it fits, in the
 * tooltip, in the keyboard reading, and in the data table.
 *
 * @fires cf-point-focus - When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, value }.
 * @part figure - The figure that holds the scale, the plot, the summary, and the data table.
 * @part legend - The color scale with its lowest and highest value.
 * @part plot - The focusable grid.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-heatmap',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'heatmap.css',
    '../../../generated/heatmap-info-scale.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'heatmap.host.css',
  ],
  shadow: true,
})
export class CfHeatmap extends CfChart {
  @Element() host!: HTMLElement;

  /** The rows to show, as a list of { key, label, short }. */
  @Prop() rows: HeatLine[] = [];
  /** The columns to show, as a list of { key, label, short }. */
  @Prop() columns: HeatLine[] = [];
  /** The color scale: blue, the scale of the info color, or red. */
  @Prop({ reflect: true }) scale: 'blue' | InfoScale | 'red' = 'blue';
  /** The lowest value. */
  @Prop() min?: number;
  /** The highest value. */
  @Prop() max?: number;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** The name of the row column in the table of the data. Without it, the text `row` of the language of the page: "Row" in English. */
  @Prop() rowLabel?: string;
  /** The heading shown when there is nothing to show. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';

  /** When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    row: string;
    column: string;
    value: number | null | undefined;
  }>;

  protected override kind: TextKey = 'heatmap';

  private get rowList(): HeatLine[] {
    return this.rows ?? [];
  }
  private get columnList(): HeatLine[] {
    return this.columns ?? [];
  }
  private get hasData(): boolean {
    return (this.data ?? []).length > 0 && this.rowList.length > 0 && this.columnList.length > 0;
  }
  private get cellHeight(): number {
    return ROW[this.size] ?? ROW.md ?? 38;
  }

  override get height(): number {
    return HEADER + this.rowList.length * this.cellHeight + 4;
  }

  private valueAt(r: number, c: number): number | null {
    const rk = this.rowList[r]?.key;
    const ck = this.columnList[c]?.key;
    const item = (this.data ?? []).find((d) => d.row === rk && d.column === ck);
    return typeof item?.value === 'number' ? item.value : null;
  }

  private get domain(): [number, number] {
    const numbers = (this.data ?? []).map((d) => d.value).filter((v): v is number => typeof v === 'number');
    return [this.min ?? Math.min(...numbers), this.max ?? Math.max(...numbers)];
  }

  // One point for every cell, row by row.
  protected override get points(): HeatPoint[] {
    return this.rowList.flatMap((row, r) =>
      this.columnList.map((col, c) => ({ label: col.label, series: row.label, value: this.valueAt(r, c), row: row.key, column: col.key })),
    );
  }

  protected override get tableColumns(): string[] {
    return [this.rowLabel ?? textOf(this.host, 'row'), ...this.columnList.map((c) => c.label)];
  }
  protected override get tableRows(): string[][] {
    return this.rowList.map((row, r) => [row.label, ...this.columnList.map((_, c) => formatValue(this.valueAt(r, c), this.fmt))]);
  }

  protected override handleKey(event: KeyboardEvent): void {
    const i = gridIndex(event, this.active, this.rowList.length, this.columnList.length);
    if (i === undefined) {
      return;
    }
    this.active = i;
    event.preventDefault();
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (!p) {
        return;
      }
      this.cfPointFocus.emit({ index: this.active, row: p.row, column: p.column, value: p.value });
    }
  }

  private layout(w: number): HeatLayout {
    const longest = Math.max(...this.rowList.map((r) => r.label.length));
    const labelW = Math.max(72, Math.min(Math.ceil(longest * FONT * GLYPH) + 16, Math.floor(w * 0.34), 200));
    const colW = (w - labelW) / Math.max(1, this.columnList.length);
    return { labelW, colW };
  }

  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const { labelW, colW } = this.layout(this.width);
    const col = Math.floor((event.clientX - box.left - labelW) / colW);
    const row = Math.floor((event.clientY - box.top - HEADER) / this.cellHeight);
    if (col < 0 || col >= this.columnList.length || row < 0 || row >= this.rowList.length) {
      this.active = -1;
      return;
    }
    this.active = row * this.columnList.length + col;
  }

  private scaleClass(): string {
    return scaleNameOf(this.scale);
  }

  protected override renderLegend(): VNode | null {
    if (!this.hasData) {
      return null;
    }
    const [lo, hi] = this.domain;
    const text = (v: number): string => formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    return (
      <div class="cf-heatmap__scale" part="legend" role="img" aria-label={textOf(this.host, 'colorScale', { lo: text(lo), hi: text(hi) })}>
        <span class="cf-heatmap__scale-title">{this.valueLabel ?? textOf(this.host, 'value')}</span>
        <span class="cf-heatmap__scale-value">{text(lo)}</span>
        <svg class="cf-heatmap__scale-svg" width="198" height="14" viewBox="0 0 198 14" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <rect class={`cf-heatmap__cell cf-heatmap__cell--${this.scaleClass()}-${i + 1}`} x={i * 22} y="0" width="22" height="14"></rect>
          ))}
        </svg>
        <span class="cf-heatmap__scale-value">{text(hi)}</span>
      </div>
    );
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return (
        <cf-chart-empty-state
          size={this.size}
          heading={this.emptyHeading ?? textOf(this.host, 'noDataForPeriod')}
          text={this.emptyText}
          icon="chart"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  protected override renderPlot(w: number): VNode {
    const rows = this.rowList;
    const cols = this.columnList;
    const { labelW, colW } = this.layout(w);
    const ch = this.cellHeight;
    const labelChars = Math.max(4, Math.floor((labelW - 12) / (FONT * GLYPH)));
    const activeRow = this.active >= 0 ? Math.floor(this.active / cols.length) : -1;
    const activeCol = this.active >= 0 ? this.active % cols.length : -1;
    if (this.active >= 0) {
      this.anchor = { x: labelW + activeCol * colW + colW / 2, y: HEADER + activeRow * ch };
    }

    // A column label that does not fit its column uses its short text, then its first 3 letters. When even that does not leave the label gap to the next
    // label, every nth label shows, evenly (the others stay in the table of the data).
    const axisWidth = (text: string): number => textWidth(text, FONT, AXIS_GLYPH);
    const columnText = (col: HeatLine): string => (axisWidth(col.label) + LABEL_GAP <= colW ? col.label : (col.short ?? col.label.slice(0, 3)));
    const columnTexts = cols.map(columnText);
    const every = thinEvery(columnTexts.map(axisWidth), colW);

    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y="0"
          width={w}
          height={HEADER + rows.length * ch}
          onPointerMove={(e: PointerEvent) => this.pick(e)}
          onPointerDown={(e: PointerEvent) => this.pick(e)}
        ></rect>
        {cols.map((_, c) =>
          c % every ? null : (
            <text
              class={`cf-chart-axis__category ${c === activeCol ? 'cf-chart-axis__category--active' : ''}`}
              x={labelW + c * colW + colW / 2}
              y={HEADER - 10}
              text-anchor="middle"
              pointer-events="none"
            >
              {columnTexts[c]}
            </text>
          ),
        )}
        {rows.map((row, r) => this.renderRow(row, r, { labelW, colW, labelChars, active: r === activeRow }))}
        {this.active >= 0 ? (
          <rect
            class="cf-heatmap__cell cf-heatmap__cell--active"
            x={labelW + activeCol * colW}
            y={HEADER + activeRow * ch}
            width={colW - GAP}
            height={ch - GAP}
            rx="2"
          ></rect>
        ) : null}
      </Fragment>
    );
  }

  // One row: its name and its cells.
  private renderRow(
    row: HeatLine,
    r: number,
    { labelW, colW, labelChars, active }: { labelW: number; colW: number; labelChars: number; active: boolean },
  ): VNode {
    const ch = this.cellHeight;
    return (
      <Fragment>
        <text
          class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
          x="0"
          y={HEADER + r * ch + ch / 2}
          pointer-events="none"
        >
          {wrapLabel(row.label, labelChars)
            .slice(0, ch >= 38 ? 2 : 1)
            .map((line, n, all) => (
              <tspan x="0" dy={n ? '1.2em' : all.length > 1 ? '-0.2em' : '0.32em'}>
                {line}
              </tspan>
            ))}
        </text>
        {this.columnList.map((_, c) => this.renderCell(r, c, labelW + c * colW, colW))}
      </Fragment>
    );
  }

  private renderCell(r: number, c: number, x: number, colW: number): VNode {
    const ch = this.cellHeight;
    const y = HEADER + r * ch;
    const v = this.valueAt(r, c);
    if (v === null) {
      return (
        <Fragment>
          <rect class="cf-heatmap__cell cf-heatmap__cell--empty" x={x} y={y} width={colW - GAP} height={ch - GAP} rx="2"></rect>
          <path class="cf-heatmap__none" d={`M${x + (colW - GAP) / 2 - 5},${y + (ch - GAP) / 2}h10`}></path>
        </Fragment>
      );
    }
    const step = stepOf(v, this.domain);
    const label = formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    const fits = textWidth(label, FONT) + 10 <= colW - GAP;
    return (
      <Fragment>
        <rect
          class={`cf-heatmap__cell cf-heatmap__cell--${this.scaleClass()}-${step}`}
          x={x}
          y={y}
          width={colW - GAP}
          height={ch - GAP}
          rx="2"
        ></rect>
        {fits ? (
          <text
            class={`cf-heatmap__value cf-heatmap__value--${step <= 4 ? 'low' : step === 5 ? 'mid' : 'high'}`}
            x={x + (colW - GAP) / 2}
            y={y + (ch - GAP) / 2}
            dy="0.32em"
            text-anchor="middle"
          >
            {label}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
