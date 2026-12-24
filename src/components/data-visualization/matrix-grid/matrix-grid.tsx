// Implements components/matrix-grid/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and matrix grid classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import type { ChartReading, ChartRow } from '../../../shared/chart.helpers';
import { gridIndex, textWidth, fitLines, wrapOrCut, thinEvery, AXIS_GLYPH } from '../../../shared/chart-parts/chart-parts';
import { FONT, GAP, HEADER, LABEL_FONT, ROW, HALF, DEFAULT_STATUSES } from './matrix-grid.helpers';
import { symbol } from './matrix-grid.symbol';
import type { MatrixHeaders, MatrixLayout, MatrixLine, MatrixPoint, MatrixStatus } from './matrix-grid.types';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import { written } from '../../../shared/printable';

// The default list. The element replaces it with the statuses in the language of the page when it loads.
const DEFAULT_LIST: MatrixStatus[] = [...DEFAULT_STATUSES];

/**
 * A grid of rows and columns with a symbol and a status name in each cell, such as the state of each compliance control
 * in each project. `rows` and `columns` are [{ key, label }]. `data` is [{ row, column, status, note }] by key.
 * `statuses` is [{ key, label, short, tone, shape }]; the default is Implemented, Partly implemented, Not implemented,
 * and Not applicable. Each status has a color and its own shape, and the cell shows its name when the column is wide enough.
 *
 * @fires cf-point-focus - When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, status, note }.
 * @part figure - The figure that holds the key, the plot, the summary, and the data table.
 * @part legend - The key of the statuses.
 * @part plot - The focusable grid.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-matrix-grid',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'matrix-grid.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'matrix-grid.host.css',
  ],
  shadow: true,
})
export class CfMatrixGrid extends CfChart {
  @Element() host!: HTMLElement;

  /** The rows to show, as a list of { key, label }. */
  @Prop() rows: MatrixLine[] = [];
  /** The columns to show, as a list of { key, label }. */
  @Prop() columns: MatrixLine[] = [];
  /** The statuses a cell can have, each with a key, a label, a short form, a tone, and a shape. */
  @Prop({ mutable: true }) statuses: MatrixStatus[] = DEFAULT_LIST;
  /** The name of the row column in the table of the data. Without it, the text `row` of the language of the page: "Row" in English. */
  @Prop() rowLabel?: string;
  /** The heading shown when there is nothing to show. Without it, the text `nothingToCompare` of the language of the page: "Nothing to compare yet" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';
  /** When a cell becomes the active reading, by pointer or keyboard. detail: { index, row, column, status, note }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    row: string | undefined;
    column: string | undefined;
    status: ChartRow[string];
    note: ChartRow[string];
  }>;

  protected override kind: TextKey = 'matrixGrid';

  private get rowList(): MatrixLine[] {
    return this.rows ?? [];
  }
  private get columnList(): MatrixLine[] {
    return this.columns ?? [];
  }
  componentWillLoad(): void {
    if (this.statuses === DEFAULT_LIST) {
      this.statuses = this.defaults();
    }
  }

  // The default statuses in the language of the page.
  private defaults(): MatrixStatus[] {
    return DEFAULT_STATUSES.map((s) => ({ ...s, label: textOf(this.host, s.label), short: textOf(this.host, s.short) }));
  }

  private get statusList(): readonly MatrixStatus[] {
    return this.statuses?.length ? this.statuses : this.defaults();
  }
  private get hasData(): boolean {
    return this.rowList.length > 0 && this.columnList.length > 0;
  }

  // The heads of the columns when the grid is `w` px wide: wrapped into up to 2 lines when every one fits whole in its column, else turned to read upward.
  // With no width yet (the first drawing) the room is the one of wrapped heads.
  private headers(w: number): MatrixHeaders {
    const colW = this.layout(w).colW;
    const chars = Math.floor((colW - GAP * 2) / (LABEL_FONT * AXIS_GLYPH));
    const wrapped = this.columnList.map((col) => fitLines(col.label, chars, 2));
    if (!w || wrapped.every(Boolean)) {
      return { turned: false, lines: wrapped.map((lines, c) => lines ?? [this.columnList[c]?.label ?? '']), height: HEADER, every: 1 };
    }
    const longest = Math.max(...this.columnList.map((col) => textWidth(col.label, LABEL_FONT, AXIS_GLYPH)));
    return { turned: true, lines: [], height: Math.max(HEADER, longest + 16), every: thinEvery([LABEL_FONT], colW) };
  }

  override get height(): number {
    return this.headers(this.width).height + this.rowList.length * ROW + 4;
  }

  private statusOf(r: number, c: number): MatrixStatus | null {
    const item = this.itemAt(r, c);
    return this.statusList.find((s) => s.key === item?.status) ?? null;
  }

  private itemAt(r: number, c: number): ChartRow | undefined {
    const rk = this.rowList[r]?.key;
    const ck = this.columnList[c]?.key;
    return (this.data ?? []).find((d) => d.row === rk && d.column === ck);
  }

  protected override get points(): MatrixPoint[] {
    return this.rowList.flatMap((row, r) => this.columnList.map((col, c) => ({ label: col.label, series: row.label, value: null, r, c })));
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    const item = this.itemAt(p.r, p.c);
    const s = this.statusOf(p.r, p.c);
    return { value: `${s?.label ?? textOf(this.host, 'noStatus')}${item?.note ? `. ${written(item.note)}` : ''}`, label: `${p.series}, ${p.label}` };
  }

  protected override get tableColumns(): string[] {
    return [this.rowLabel ?? textOf(this.host, 'row'), ...this.columnList.map((c) => c.label)];
  }
  protected override get tableRows(): string[][] {
    return this.rowList.map((row, r) => [row.label, ...this.columnList.map((_, c) => this.statusOf(r, c)?.label ?? textOf(this.host, 'noStatus'))]);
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
    const p = this.activeChanged() ? this.points[this.active] : undefined;
    if (p) {
      const item = this.itemAt(p.r, p.c);
      this.cfPointFocus.emit({
        index: this.active,
        row: this.rowList[p.r]?.key,
        column: this.columnList[p.c]?.key,
        status: item?.status ?? null,
        note: item?.note ?? '',
      });
    }
  }

  private layout(w: number): MatrixLayout {
    const longest = Math.max(...this.rowList.map((r) => r.label.length));
    const labelW = Math.max(84, Math.min(Math.ceil(longest * LABEL_FONT * AXIS_GLYPH) + 16, Math.floor(w * 0.32), 210));
    return { labelW, colW: (w - labelW) / Math.max(1, this.columnList.length) };
  }

  // The cell under the pointer, from its place in the grid.
  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const { labelW, colW } = this.layout(this.width);
    const col = Math.floor((event.clientX - box.left - labelW) / colW);
    const row = Math.floor((event.clientY - box.top - this.headers(this.width).height) / ROW);
    if (col < 0 || col >= this.columnList.length || row < 0 || row >= this.rowList.length) {
      this.active = -1;
      return;
    }
    this.active = row * this.columnList.length + col;
  }

  // Called only from super.renderLoaded, which renderLoaded reaches only with data.
  protected override renderLegend(): VNode | null {
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'status')}>
        {this.statusList.map((s) => (
          <li class="cf-legend__item">
            <svg class="cf-matrix-grid__key" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {symbol(s, 11, 11)}
            </svg>
            <span class="cf-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return (
        <cf-chart-empty-state
          size={this.size}
          heading={this.emptyHeading ?? textOf(this.host, 'nothingToCompare')}
          text={this.emptyText}
          icon="shield"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  protected override renderPlot(w: number): VNode {
    const rows = this.rowList;
    const cols = this.columnList;
    const { labelW, colW } = this.layout(w);
    const head = this.headers(w);
    const top = head.height;
    const activeRow = this.active >= 0 ? Math.floor(this.active / cols.length) : -1;
    const activeCol = this.active >= 0 ? this.active % cols.length : -1;
    if (this.active >= 0) {
      this.anchor = { x: labelW + activeCol * colW + colW / 2, y: top + activeRow * ROW };
    }
    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y="0"
          width={w}
          height={top + rows.length * ROW}
          onPointerMove={(e: PointerEvent) => this.pick(e)}
          onPointerDown={(e: PointerEvent) => this.pick(e)}
        ></rect>
        {cols.map((col, c) => this.renderHead(head, col, c, labelW + c * colW + colW / 2, c === activeCol))}
        {rows.map((row, r) => this.renderRow(row, r, { labelW, colW, top, active: r === activeRow }))}
        {this.active >= 0 ? (
          <rect
            class="cf-matrix-grid__cell cf-matrix-grid__cell--active"
            x={labelW + activeCol * colW}
            y={top + activeRow * ROW}
            width={colW - GAP}
            height={ROW - GAP}
            rx="4"
          ></rect>
        ) : null}
      </Fragment>
    );
  }

  // The head of one column: turned to read upward, or wrapped into lines.
  private renderHead(head: MatrixHeaders, col: MatrixLine, c: number, cx: number, isActive: boolean): VNode | null {
    const active = isActive ? 'cf-chart-axis__category--active' : '';
    const top = head.height;
    if (head.turned) {
      return c % head.every ? null : (
        <text
          class={`cf-chart-axis__category ${active}`}
          x={cx}
          y={top - 8}
          dy="0.32em"
          transform={`rotate(-90 ${cx} ${top - 8})`}
          pointer-events="none"
        >
          {col.label}
        </text>
      );
    }
    const lines = head.lines[c] ?? [];
    return (
      <text class={`cf-chart-axis__category ${active}`} x={cx} y={top - 10 - (lines.length - 1) * 15} text-anchor="middle" pointer-events="none">
        {lines.map((l, n) => (
          <tspan x={cx} dy={n ? 15 : 0}>
            {l}
          </tspan>
        ))}
      </text>
    );
  }

  // One row: its name and its cells.
  private renderRow(
    row: MatrixLine,
    r: number,
    { labelW, colW, top, active }: { labelW: number; colW: number; top: number; active: boolean },
  ): VNode {
    const labelChars = Math.max(4, Math.floor((labelW - 12) / (LABEL_FONT * AXIS_GLYPH)));
    return (
      <Fragment>
        <text
          class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
          x="0"
          y={top + r * ROW + ROW / 2}
          pointer-events="none"
        >
          {wrapOrCut(row.label, labelChars).map((line, n, all) => (
            <tspan x="0" dy={n ? '1.2em' : all.length > 1 ? '-0.2em' : '0.32em'}>
              {line}
            </tspan>
          ))}
        </text>
        {this.columnList.map((_, c) => this.renderCell(r, c, labelW + c * colW, top + r * ROW, colW - GAP))}
      </Fragment>
    );
  }

  private renderCell(r: number, c: number, x: number, y: number, cw: number): VNode {
    const s = this.statusOf(r, c);
    const text = s?.short ?? '';
    const withText = s !== null && textWidth(text, FONT) + 2 * HALF + 26 <= cw;
    const cx = withText ? x + cw / 2 - (textWidth(text, FONT) + 8) / 2 : x + cw / 2;
    return (
      <Fragment>
        <rect class="cf-matrix-grid__cell" x={x} y={y} width={cw} height={ROW - GAP} rx="4"></rect>
        {s ? symbol(s, cx, y + (ROW - GAP) / 2) : null}
        {withText ? (
          <text class="cf-matrix-grid__text" x={cx + HALF + 8} y={y + (ROW - GAP) / 2} dy="0.32em">
            {text}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
