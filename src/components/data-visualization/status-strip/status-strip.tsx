// Implements components/status-strip/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and status strip classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import type { ChartPoint, ChartReading, ChartRow, RowFocus } from '../../../shared/chart.helpers';
import { time } from '../../../shared/chart-parts/chart-parts';
import { dateFormat } from '../../../shared/language/formats';
import { BLOCK, GAP, PITCH, STRIDE, STATUS, statusOf, statusLabel } from './status-strip.helpers';
import type { StripLayout } from './status-strip.types';
import { written } from '../../../shared/printable';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A row of small blocks, one for each day, that shows the status of a service over time, such as 90 days of uptime.
 * `data` is [{ date: '2026-08-03', status: 'operational' | 'degraded' | 'outage' | 'nodata', note }], in date order.
 * Status shows as a block height and a color. A narrow container wraps the days into equal rows.
 *
 * @fires cf-point-focus - When a day becomes the active reading, by pointer or keyboard. detail: { index, date, status, note }.
 * @part figure - The figure that holds the legend, the strip, the summary, and the data table.
 * @part legend - The key of the statuses.
 * @part plot - The focusable strip.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-status-strip',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'status-strip.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'status-strip.host.css',
  ],
  shadow: true,
})
export class CfStatusStrip extends CfChart {
  @Element() host!: HTMLElement;

  /** The heading shown when there is nothing to show. Without it, the text `noStatusHistory` of the language of the page: "No status history yet" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';
  /** When a day becomes the active reading, by pointer or keyboard. detail: { index, date, status, note }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<RowFocus>;

  protected override kind: TextKey = 'statusStrip';

  private get days(): ChartRow[] {
    return this.data ?? [];
  }

  // Days in each row and the number of rows for the current width: the most days that keep blocks 8 px apart or more.
  private get layout(): StripLayout {
    const n = this.days.length;
    // Before the width is known the strip is one row, the fewest it can have, so the plot area reserves that height from the first render.
    if (!this.width) {
      return { perRow: Math.max(1, n), rows: 1 };
    }
    const w = Math.max(1, this.width);
    const perRow = w / n >= PITCH ? n : Math.ceil(n / Math.ceil((n * PITCH) / w));
    return { perRow: Math.max(1, perRow), rows: Math.ceil(n / Math.max(1, perRow)) };
  }

  override get height(): number {
    return this.days.length ? this.layout.rows * STRIDE - 10 : 0;
  }

  protected override get points(): ChartPoint[] {
    return this.days.map((d) => ({ label: dateFormat(this.language, 'long').format(time(d.date)), value: null }));
  }
  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'date'), textOf(this.host, 'status'), textOf(this.host, 'note')];
  }
  protected override get tableRows(): string[][] {
    return this.days.map((d) => [
      dateFormat(this.language, 'long').format(time(d.date)),
      textOf(this.host, statusLabel(d)),
      written(d.note || textOf(this.host, 'none')),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const d = this.days[i];
    if (!d) {
      return null;
    }
    return {
      value: `${textOf(this.host, statusLabel(d))}${d.note ? `. ${written(d.note)}` : ''}`,
      label: dateFormat(this.language, 'long').format(time(d.date)),
    };
  }

  protected override handleKey(event: KeyboardEvent): void {
    const n = this.days.length;
    const { perRow } = this.layout;
    const at = this.active < 0 ? 0 : this.active;
    const moves = new Map([
      ['ArrowRight', 1],
      ['ArrowLeft', -1],
      ['ArrowDown', perRow],
      ['ArrowUp', -perRow],
    ]);
    const move = moves.get(event.key);
    if (move !== undefined) {
      this.active = this.active < 0 ? 0 : Math.max(0, Math.min(n - 1, at + move));
    } else if (event.key === 'Home') {
      this.active = 0;
    } else if (event.key === 'End') {
      this.active = n - 1;
    } else if (event.key === 'Escape') {
      this.active = -1;
    } else {
      return;
    }
    event.preventDefault();
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const d = this.days[this.active];
      this.cfPointFocus.emit({ index: this.active, ...d });
    }
  }

  // The day under the pointer, from its place in the strip.
  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const { perRow, rows } = this.layout;
    const col = Math.floor(((event.clientX - box.left) / this.width) * perRow);
    const row = Math.floor((event.clientY - box.top) / STRIDE);
    if (col < 0 || col >= perRow || row < 0 || row >= rows) {
      this.active = -1;
      return;
    }
    const i = row * perRow + col;
    this.active = i < this.days.length ? i : -1;
  }

  protected override renderLegend(): VNode | null {
    const present = Object.keys(STATUS).filter((s) => s !== 'nodata' || this.days.some((d) => d.status === 'nodata'));
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'status')}>
        {present.map((s) => (
          <li class="cf-legend__item">
            <svg class="cf-status-strip__key" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
              <rect class={`cf-status-strip__block cf-status-strip__block--${s}`} x="1" y="3" width="8" height="10" rx="1"></rect>
            </svg>
            <span class="cf-legend__label">{textOf(this.host, STATUS[s]?.label ?? 'noData')}</span>
          </li>
        ))}
      </ul>
    );
  }

  override renderLoaded(): VNode {
    if (!this.days.length) {
      return (
        <cf-chart-empty-state
          size="sm"
          heading={this.emptyHeading ?? textOf(this.host, 'noStatusHistory')}
          text={this.emptyText}
          icon="clock"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  protected override renderTooltip(): VNode | null {
    const d = this.days[this.active];
    if (!d) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{textOf(this.host, statusLabel(d))}</span>
        <span class="cf-chart-tooltip__label">{dateFormat(this.language, 'long').format(time(d.date))}</span>
        {d.note ? <span class="cf-chart-tooltip__label">{written(d.note)}</span> : null}
      </div>
    );
  }

  protected override renderPlot(w: number): VNode {
    const days = this.days;
    const { perRow, rows } = this.layout;
    const pitch = w / perRow;
    const bw = Math.max(2, pitch - GAP);
    if (this.active >= 0) {
      this.anchor = { x: (this.active % perRow) * pitch + bw / 2, y: Math.floor(this.active / perRow) * STRIDE };
    }
    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y="0"
          width={w}
          height={rows * STRIDE - 10}
          onPointerMove={(e: PointerEvent) => this.pick(e)}
          onPointerDown={(e: PointerEvent) => this.pick(e)}
        ></rect>
        {days.map((d, i) => this.renderBlock(d, i, perRow, pitch, bw))}
        {Array.from({ length: rows }, (_, r) => this.renderRowLabels(r, perRow, pitch, w))}
        {this.active >= 0 ? (
          <rect
            class="cf-status-strip__active"
            x={(this.active % perRow) * pitch - 1}
            y={Math.floor(this.active / perRow) * STRIDE - 3}
            width={bw + 2}
            height={BLOCK + 6}
            rx="3"
          ></rect>
        ) : null}
      </Fragment>
    );
  }

  private renderBlock(d: ChartRow, i: number, perRow: number, pitch: number, bw: number): VNode {
    const s = statusOf(d);
    const share = STATUS[s]?.share ?? 1;
    const x = (i % perRow) * pitch;
    const y = Math.floor(i / perRow) * STRIDE + BLOCK * (1 - share);
    return s === 'nodata' ? (
      <rect
        class="cf-status-strip__block cf-status-strip__block--nodata"
        x={x + 0.5}
        y={y + 0.5}
        width={bw - 1}
        height={BLOCK * share - 1}
        rx="1"
      ></rect>
    ) : (
      <rect
        class={`cf-status-strip__block cf-status-strip__block--${s}`}
        x={x}
        y={y}
        width={bw}
        height={BLOCK * share}
        rx={Math.min(2, bw / 2)}
      ></rect>
    );
  }

  // The first and the last date of one row.
  private renderRowLabels(r: number, perRow: number, pitch: number, w: number): VNode {
    const days = this.days;
    const first = days[r * perRow];
    const last = days[Math.min(days.length, (r + 1) * perRow) - 1];
    return (
      <Fragment>
        <text class="cf-chart-axis__category" x="0" y={r * STRIDE + BLOCK + 20}>
          {dateFormat(this.language, 'short').format(time(first?.date))}
        </text>
        <text
          class="cf-chart-axis__category"
          x={Math.min(w, Math.min(days.length - r * perRow, perRow) * pitch - GAP)}
          y={r * STRIDE + BLOCK + 20}
          text-anchor="end"
        >
          {dateFormat(this.language, 'short').format(time(last?.date))}
        </text>
      </Fragment>
    );
  }
}
