// The base class of every chart, whatever its data looks like: sizing, keyboard reading, the tooltip, and the data table. Rules: foundations/data-visualization.md.
// Each chart renders its own marks and styles them with its own stylesheet; the axis, tooltip, and data table use the chart-axis,
// chart-tooltip, and chart-data-table classes. The scales, ticks, and number formats are in chart.helpers.ts. The class is in a file of its
// own because Stencil reads a base class only through an import.
import { Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfSkeletonElement } from './skeleton';
import type { SkeletonKind } from './skeleton';
import { marked } from './text-kinds';
import { placeTooltip } from './place-tooltip';
import type { TooltipAnchor } from './place-tooltip';
import type { Box } from './label-boxes';
import { HEIGHTS, formatValue, isNumberCell } from './chart.helpers';
import type { ChartFocus, ChartPoint, ChartReading, FormatOptions } from './chart.helpers';
import { isNoteAt, textsOfNotes } from './chart-notes';
import type { ChartNote } from './chart-notes';
import type { ChartReference } from './reference-line.types';
import { resizeObserver } from './observers';
import { paletteStyle } from './chart-palette';
import type { ChartPalette, NumberFormat, Size } from './setting-types';
import { readerOf, textOf } from './language/language';
import type { TextKey } from './language/english';
import type { Reader } from './language/reader';

/**
 * Base class of every chart. A subclass has the setting `data`, sets `kind` (for the keyboard hint), implements `points` (the readable values,
 * in reading order, as { label, value, series }), `tableColumns` and `tableRows`, and `renderPlot(width, height)`.
 */
export abstract class CfChartFrame extends CfSkeletonElement {
  protected override skeletonKind: SkeletonKind = 'area';

  /** The accessible name of the item, read by a screen reader. */
  @Prop() label = '';
  /** One sentence that says what the content shows. */
  @Prop() summary = '';
  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() format: NumberFormat = 'number';
  /** The unit written after a value. */
  @Prop() unit = '';
  /** The height of the chart: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The set of colors of the chart. Without one, it takes `chart.defaultPalette` of the config. */
  @Prop() palette?: ChartPalette;
  /** Notes on the values of the chart. `at` is the label of the value in the data; `series` is the key of its series, when there are several. */
  @Prop() annotations: ChartNote[] = [];
  /** Values to compare with, such as a budget: each a line across the chart, or a line of text under a chart that has no axis of values. */
  @Prop() references: ChartReference[] = [];
  /** Leaves out the table of the data under the chart. */
  @Prop() hideTable = false;
  /** Leaves out the tooltip at the value that the pointer or the keyboard is on. */
  @Prop() hideTooltip = false;
  /** Leaves out the legend. */
  @Prop() hideLegend = false;
  /** Leaves out the lines and the labels of the axes. */
  @Prop() hideAxes = false;

  /** When a value becomes the active reading, by pointer or keyboard. detail: { index, label, value, series, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<ChartFocus>;

  // The index into `points` of the value being read, or -1.
  @State() active = -1;
  // The width of the host, in px, from the resize report.
  @State() width = 0;

  // The words of the keyboard hint of the plot: "Bar chart. Use the arrow keys to read each bar."
  protected kind: TextKey = 'chart';
  // Where the tooltip goes: a subclass sets { x, y } while rendering the mark that is active.
  protected anchor: TooltipAnchor | null = null;

  private resizeObserver?: ResizeObserver;
  private seenActive = -1;

  private readonly onKey = (event: KeyboardEvent): void => this.handleKey(event);
  private readonly clearActive = (): void => {
    this.active = -1;
  };

  override connectedCallback(): void {
    super.connectedCallback();
    // The width is read at once, so the first drawing already has it (a drawing whose height follows its width does not change height when the resize report comes).
    this.width = this.width || this.host.clientWidth;
    this.resizeObserver = resizeObserver(([entry]) => {
      if (entry) {
        this.measured(entry.contentRect);
      }
    });
    this.resizeObserver.observe(this.host);
  }

  // Takes the size of the host from the resize report.
  protected measured({ width }: DOMRectReadOnly): void {
    this.width = Math.floor(width);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  // `active` is an index into `points`. When the data changes (a new list, fewer bands) and the index is past the end of the new points, it is
  // cleared here, once for every chart, before anything draws: no render reads a point that is not there. An index that is still in range stays.
  componentWillRender(): void {
    if (this.active >= 0 && this.active >= this.points.length) {
      this.active = -1;
    }
  }

  // True once for each change of `active` since the last call.
  private activeChanged(): boolean {
    const changed = this.active !== this.seenActive;
    this.seenActive = this.active;
    return changed;
  }

  // The height of the drawing, from `size`.
  get height(): number {
    return HEIGHTS[this.size] ?? HEIGHTS.md;
  }
  // The language of the page, which dates and numbers are written in.
  protected get reader(): Reader {
    return readerOf(this.host);
  }
  protected get fmt(): FormatOptions {
    return { format: this.format, unit: this.unit, reader: this.reader };
  }
  protected abstract get points(): ChartPoint[];
  protected abstract get tableColumns(): string[];
  protected abstract get tableRows(): string[][];

  // Which table columns hold numbers and align to the end. A chart may declare it by returning one boolean per column.
  // Otherwise a column after the first is numeric when every non-empty cell in it is a formatted number, currency,
  // percent, or "No data". The first column is the row header and aligns to the start.
  protected get tableNumeric(): boolean[] {
    const rows = this.tableRows;
    const noData = textOf(this.host, 'noData');
    return this.tableColumns.map(
      (_, i) =>
        i > 0 &&
        rows.every((row) => {
          const cell = String(row[i] ?? '').trim();
          return cell === '' || isNumberCell(cell, noData);
        }),
    );
  }

  // Arrow keys move through the values in reading order; Home and End jump; Escape hides the reading, and without one it is left for the dialog around the chart.
  protected handleKey(event: KeyboardEvent): void {
    const n = this.points.length;
    if (!n) {
      return;
    }
    const moves = new Map([
      ['ArrowRight', 1],
      ['ArrowDown', 1],
      ['ArrowLeft', -1],
      ['ArrowUp', -1],
    ]);
    const move = moves.get(event.key);
    if (move !== undefined) {
      this.active = this.active < 0 ? 0 : (this.active + move + n) % n;
    } else if (event.key === 'Home') {
      this.active = 0;
    } else if (event.key === 'End') {
      this.active = n - 1;
    } else if (event.key === 'Escape' && this.active >= 0) {
      this.active = -1;
    } else {
      return;
    }
    event.preventDefault();
  }

  // The reading of the active point, for the tooltip and the live announcement.
  protected reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return { value: formatValue(p.value, this.fmt), label: p.series ? `${p.series}, ${p.label}` : p.label };
  }

  // The text of the notes at each point, or an empty list.
  protected get notes(): string[] {
    return textsOfNotes(this.annotations, this.points, isNoteAt);
  }

  // Whether the drawing itself shows the notes and the reference lines. What it does not show stands under it as text.
  protected get drawsNotes(): boolean {
    return false;
  }
  protected get drawsReferences(): boolean {
    return false;
  }
  private renderRemarks(): VNode | null {
    const { notes, points } = this;
    const written = this.drawsNotes ? [] : points.flatMap(({ label }, i) => (notes[i] ? [{ name: label, text: notes[i] ?? '' }] : []));
    const compared = this.drawsReferences
      ? []
      : (this.references ?? []).map(({ label, value }) => ({ name: label, text: formatValue(value, this.fmt) }));
    const all = [...compared, ...written];
    return all.length === 0 ? null : (
      <ul class="cf-chart-axis__remarks" role="list">
        {all.map(({ name, text }) => (
          <li>
            <strong>{name}</strong>: {text}
          </li>
        ))}
      </ul>
    );
  }

  // The note of the active point, as the last line of the tooltip.
  protected renderNoteLine(): VNode | null {
    const note = this.notes[this.active];
    return note ? <span class="cf-chart-tooltip__label">{note}</span> : null;
  }

  // The note of each row of the table. A chart whose rows are not its points returns none, and shows the notes under the drawing only.
  protected get rowNotes(): string[] {
    return this.notes;
  }

  // The rows of the table, with a column for the notes when there is one.
  private notedTable(): { columns: string[]; rows: string[][]; numeric: boolean[] } {
    const [columns, rows, numeric] = [this.tableColumns, this.tableRows, this.tableNumeric];
    const notes = this.rowNotes;
    if (notes.every((note) => note === '')) {
      return { columns, rows, numeric };
    }
    const none = textOf(this.host, 'none');
    return { columns: [...columns, textOf(this.host, 'note')], rows: rows.map((row, i) => [...row, notes[i] || none]), numeric: [...numeric, false] };
  }

  // The boxes of the labels of the drawing, in the pixels of the plot area, that a tooltip keeps clear of. A text with `data-under-tooltip` may be covered:
  // where it stands, keeping clear of it would put the tooltip far from its mark.
  protected labelBoxes(plot: Element): Box[] {
    const origin = plot.getBoundingClientRect();
    return [...plot.querySelectorAll('svg text:not([data-under-tooltip])')]
      .map((text) => {
        const box = text.getBoundingClientRect();
        return { x0: box.left - origin.left, y0: box.top - origin.top, x1: box.right - origin.left, y1: box.bottom - origin.top };
      })
      .filter((box) => box.x1 > box.x0);
  }

  componentDidRender(): void {
    this.setTooltip();
    const point = this.activeChanged() ? this.points[this.active] : undefined;
    if (point) {
      const { label, at = label, value, key, values } = point;
      this.cfPointFocus.emit({
        index: this.active,
        label: at,
        ...(value === undefined ? {} : { value }),
        ...(key === undefined ? {} : { series: key }),
        ...(values ? { values } : {}),
      });
    }
  }

  // Places the tooltip next to the active mark, where it covers no label (placeTooltip). Subclasses set this.anchor = { x, y } while rendering.
  protected setTooltip(): void {
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.cf-chart-tooltip');
    if (tip && this.anchor) {
      const plot = root?.querySelector('[part="plot"]');
      const { x, y } = placeTooltip({
        anchor: this.anchor,
        size: [tip.offsetWidth, tip.offsetHeight],
        bounds: [plot?.clientWidth ?? this.width, plot?.clientHeight || this.height],
        labels: plot ? this.labelBoxes(plot) : [],
      });
      tip.style.setProperty('inset-inline-start', `${x}px`);
      tip.style.setProperty('inset-block-start', `${y}px`);
    }
  }

  protected renderTooltip(): VNode | null {
    const r = this.reading();
    return r ? (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{r.value}</span>
        <span class="cf-chart-tooltip__label">{r.label}</span>
        {this.renderNoteLine()}
      </div>
    ) : null;
  }

  protected renderTable(): VNode | null {
    if (this.hideTable) {
      return null;
    }
    const { columns, rows, numeric } = this.notedTable();
    const end = (i: number): Record<string, boolean> => ({ 'cf-chart-data-table__number': numeric[i] === true });
    return (
      <details class="cf-chart-data-table" part="table">
        <summary class="cf-chart-data-table__toggle">{textOf(this.host, 'showDataAsTable')}</summary>
        <div class="cf-table__wrapper cf-chart-data-table__scroll">
          <table class="cf-table cf-table--compact cf-chart-data-table__table">
            <caption class="cf-visually-hidden-text">{this.label}</caption>
            <thead class="cf-table__head">
              <tr class="cf-table__row">
                {columns.map((c, i) => (
                  <th scope="col" class={{ 'cf-table__header-cell': true, ...end(i) }}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody class="cf-table__body">
              {rows.map((row) => (
                <tr class="cf-table__row">
                  {row.map((cell, i) =>
                    i ? (
                      <td class={{ 'cf-table__cell': true, ...end(i) }}>{marked(cell)}</td>
                    ) : (
                      <th scope="row" class={{ 'cf-table__cell': true, 'cf-table__cell--row-header': true, ...end(i) }}>
                        {marked(cell)}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    );
  }

  // Charts with 2 or more series return their legend here; it renders above the plot, unless the page left it out.
  protected renderLegend(): VNode | null {
    return null;
  }

  // Extra classes on the figure, for a chart whose stylesheet styles the figure itself.
  protected get figureClass(): string {
    return 'cf-chart-axis';
  }
  // Extra classes on the focusable plot area.
  protected get plotClass(): string {
    return 'cf-chart-axis__plot';
  }
  // What one arrow key press reads, for the plot's accessible name: "each value", "each date", "each bar".
  protected get readUnit(): TextKey {
    return 'unitValue';
  }
  // The width and height of the drawing handed to renderPlot(). A chart whose drawing is not the full width returns its own.
  protected get plotSize(): [number, number] {
    return [this.width, this.height];
  }

  // Draws the marks of the chart inside the svg, `w` by `h` px.
  protected abstract renderPlot(w: number, h: number): VNode | VNode[] | null;

  // The focusable plot area with its drawing and tooltip. The width is known only after the first render (the resize report), but the
  // height of the drawing is not: the area reserves it from the first render, so the page under the chart does not move when the svg is drawn.
  // The stylesheet reads it as --chart-axis-plot-block-size: the element's own wiring, not a setting for a product. It is bound in the template,
  // not set in componentDidRender, because a chart that overrides componentDidRender (the line chart) need not call the base one.
  protected renderPlotArea(): VNode {
    const [pw, ph] = this.plotSize;
    return (
      <div
        class={this.plotClass}
        part="plot"
        tabindex="0"
        role="group"
        style={{ '--chart-axis-plot-block-size': `${ph}px` }}
        aria-label={textOf(this.host, 'chartHint', { label: this.label, kind: textOf(this.host, this.kind), unit: textOf(this.host, this.readUnit) })}
        aria-describedby={this.summary ? 'summary' : undefined}
        onKeyDown={this.onKey}
        onBlur={this.clearActive}
        onPointerLeave={this.clearActive}
      >
        {this.width ? (
          <svg class="cf-chart-axis__svg" width={pw} height={ph} viewBox={`0 0 ${pw} ${ph}`} aria-hidden="true">
            {this.renderPlot(pw, ph)}
          </svg>
        ) : null}
        {this.hideTooltip ? null : this.renderTooltip()}
      </div>
    );
  }

  // What sits between the figure's start and its summary: the legend above the plot. A chart that lays the legend out
  // differently, such as beside the plot, overrides this and calls renderLegend() and renderPlotArea() itself.
  protected renderBody(): VNode[] {
    return [this.hideLegend ? null : this.renderLegend(), this.renderPlotArea()].filter((node): node is VNode => node !== null);
  }

  renderLoaded(): VNode {
    const r = this.reading();
    this.anchor = null;
    return (
      <figure class={{ [this.figureClass]: true, 'cf-chart-axis--bare': this.hideAxes }} part="figure" style={paletteStyle(this.palette)}>
        {this.renderBody()}
        {this.renderRemarks()}
        {this.summary ? (
          <figcaption class="cf-chart-axis__summary" id="summary">
            {this.summary}
          </figcaption>
        ) : null}
        <p class="cf-visually-hidden-text" aria-live="polite">
          {r ? [`${r.label}: ${r.value}`, this.notes[this.active] ?? ''].filter((text) => text !== '').join('. ') : ''}
        </p>
        {this.renderTable()}
      </figure>
    );
  }
}
