// Implements components/choropleth-map/spec.md, spec version 0.2.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and choropleth map classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue, niceTicks, tickFormat } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { BY_NAME, COLS, MAX_BINS, MAX_CELL, READING, ROWS, STEPS } from './choropleth-map.helpers';
import type { StatePoint, StateTile, ValueClasses } from './choropleth-map.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A tile map of the 50 US states: one equal square tile for each state, placed on a grid that approximates its
 * position, and colored by value on a sequential scale. `data` is [{ state, value }] with the state's full name. A
 * state with no entry or a `null` value shows as "No data". It is not a boundary map.
 *
 * @fires cf-point-focus - When a state becomes the active reading, by pointer or keyboard. detail: { index, state, value }.
 * @part figure - The figure that holds the legend, the map, the summary, and the data table.
 * @part legend - The color classes and their ranges.
 * @part plot - The focusable map area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-choropleth-map',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'choropleth-map.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'choropleth-map.host.css',
  ],
  shadow: true,
})
export class CfChoroplethMap extends CfChart {
  @Element() host!: HTMLElement;

  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a state becomes the active reading, by pointer or keyboard. detail: { index, state, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    state: string;
    value: number | null | undefined;
  }>;

  protected override kind: TextKey = 'tileMapStates';

  // Before the width is known the cell is the largest it can be, so the plot area reserves the tallest map from the first render.
  private get cell(): number {
    return this.width ? Math.max(0, Math.min(MAX_CELL, Math.floor(this.width / COLS))) : MAX_CELL;
  }
  override get height(): number {
    return this.cell * ROWS;
  }

  // Value by state name.
  private get valueByState(): Map<string, number> {
    const found = new Map<string, number>();
    for (const d of this.data ?? []) {
      if (typeof d.state === 'string' && typeof d.value === 'number') {
        found.set(d.state, d.value);
      }
    }
    return found;
  }

  // The class edges, from clean ticks, and the ramp step of each class.
  private get classes(): ValueClasses {
    const vals = [...this.valueByState.values()];
    if (!vals.length) {
      return { edges: [], steps: [] };
    }
    let edges: number[] = [];
    for (const count of [6, 5, 4, 3, 2]) {
      edges = niceTicks(Math.min(0, ...vals), Math.max(...vals), count);
      if (edges.length - 1 <= MAX_BINS) {
        break;
      }
    }
    const m = Math.max(1, edges.length - 1);
    return { edges, steps: [...(STEPS[m] ?? STEPS[MAX_BINS] ?? [])] };
  }

  private stepOf(value: number | null): number | null {
    const { edges, steps } = this.classes;
    if (typeof value !== 'number' || !edges.length) {
      return null;
    }
    let k = 0;
    while (k < steps.length - 1 && value >= (edges[k + 1] ?? Infinity)) {
      k += 1;
    }
    return steps[k] ?? null;
  }

  protected override get points(): StatePoint[] {
    const byState = this.valueByState;
    return READING.map((c) => ({ label: c.name, value: byState.get(c.name) ?? null, state: c }));
  }

  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'state'), this.valueLabel ?? textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    const byState = this.valueByState;
    return BY_NAME.map((c) => [c.name, formatValue(byState.get(c.name) ?? null, this.fmt)]);
  }

  // Arrow Left and Right step through the states row by row. Arrow Up and Down move to the nearest tile in the row above
  // or below.
  protected override handleKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      this.moveVertically(event.key === 'ArrowDown' ? 1 : -1);
      event.preventDefault();
      return;
    }
    super.handleKey(event);
  }

  private moveVertically(dir: number): void {
    const at = READING[this.active];
    if (!at) {
      this.active = 0;
      return;
    }
    for (let row = at.row + dir; row >= 0 && row < ROWS; row += dir) {
      const options = READING.filter((c) => c.row === row);
      const [first] = options;
      if (first) {
        const next = options.reduce((best, c) => (Math.abs(c.col - at.col) < Math.abs(best.col - at.col) ? c : best), first);
        this.active = READING.indexOf(next);
        break;
      }
    }
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return { value: formatValue(p.value, this.fmt), label: p.label };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (!p) {
        return;
      }
      this.cfPointFocus.emit({ index: this.active, state: p.state.name, value: p.value });
    }
  }

  protected override renderLegend(): VNode | null {
    const { edges, steps } = this.classes;
    if (!edges.length) {
      return null;
    }
    const missing = this.points.some((p) => p.value === null);
    const edgeText = tickFormat(edges, this.fmt);
    const range = (k: number): string =>
      textOf(this.host, 'fromTo', { from: edgeText(edges[k] ?? Number.NaN), to: edgeText(edges[k + 1] ?? Number.NaN) });
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'valueClasses')}>
        {steps.map((step, k) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-choropleth-map__key--b${step}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{range(k)}</span>
          </li>
        ))}
        {missing ? (
          <li class="cf-legend__item">
            <span class="cf-legend__swatch cf-choropleth-map__key--empty" aria-hidden="true"></span>
            <span class="cf-legend__label">{textOf(this.host, 'noData')}</span>
          </li>
        ) : null}
      </ul>
    );
  }

  protected override renderPlot(w: number): VNode | null {
    const cell = this.cell;
    if (!cell) {
      return null;
    }
    const x0 = Math.floor((w - cell * COLS) / 2);
    const gap = cell >= 40 ? 2 : 1;
    const pts = this.points;
    const at = (c: StateTile): { x: number; y: number; s: number } => ({ x: x0 + c.col * cell + gap, y: c.row * cell + gap, s: cell - 2 * gap });
    const activePoint = this.active >= 0 ? pts[this.active] : undefined;
    const outline = activePoint ? at(activePoint.state) : null;
    if (outline) {
      this.anchor = { x: outline.x + outline.s / 2, y: outline.y };
    }
    return (
      <Fragment>
        {pts.map((p, i) => this.renderTile(p, i, at(p.state), cell >= 46))}
        {outline ? <rect class="cf-choropleth-map__outline" x={outline.x} y={outline.y} width={outline.s} height={outline.s} rx="2"></rect> : null}
      </Fragment>
    );
  }

  private renderTile(p: StatePoint, i: number, { x, y, s }: { x: number; y: number; s: number }, roomForValue: boolean): VNode {
    const step = this.stepOf(p.value);
    const label = step ? `cf-choropleth-map__label--b${step}` : '';
    const amountText = (v: number): string => formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    return (
      <Fragment>
        <rect
          class={`cf-choropleth-map__tile ${step ? `cf-choropleth-map__tile--b${step}` : 'cf-choropleth-map__tile--empty'}`}
          x={x}
          y={y}
          width={s}
          height={s}
          rx="2"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <text
          class={`cf-choropleth-map__abbr ${label}`}
          x={x + s / 2}
          y={y + s / 2 + (roomForValue && p.value !== null ? -2 : 4)}
          text-anchor="middle"
          pointer-events="none"
        >
          {p.state.abbr}
        </text>
        {roomForValue && p.value !== null ? (
          <text class={`cf-choropleth-map__amount ${label}`} x={x + s / 2} y={y + s / 2 + 12} text-anchor="middle" pointer-events="none">
            {amountText(p.value)}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
