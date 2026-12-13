import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { BxChart } from '../../../shared/chart';
import { GLYPH, bandScale, formatValue, wrapLabel } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { FONT, textWidth } from '../../../shared/chart-parts/chart-parts';
import { LABEL_CHARS, NAME_SHARE, ROW, SIDE_GAP, SMALLEST_BAR, TOP, funnelStages } from './funnel-chart.helpers';
import type { FunnelPlot, FunnelPointFocus, FunnelStage } from './funnel-chart.types';

// A small share reads "under 1%", because "0%" would say that nobody is left.
const percent = (share: number | null): string => (share !== null && share > 0 && share < 0.5 ? 'under 1%' : formatValue(share, { format: 'percent', digits: 0 }));

/**
 * A chart that shows how many remain at each stage of a process, as centered bars whose widths follow the values. `data` is
 * [{ label, value }], first stage first. Each stage also shows its share of the first stage. A stage without a value has no bar and
 * reads "No data".
 *
 * @fires bx-point-focus - When a stage becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'bx-funnel-chart',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css', '../chart-tooltip/chart-tooltip.css', '../chart-data-table/chart-data-table.css',
    'funnel-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'funnel-chart.host.css',
  ],
  shadow: true,
})
export class BxFunnelChart extends BxChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the column of stages in the table of the data. */
  @Prop() categoryLabel = 'Stage';
  /** The name of the column of values in the table of the data. */
  @Prop() valueLabel = 'Value';
  /** When a stage becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'bx-point-focus', bubbles: true, composed: true, cancelable: false }) bxPointFocus!: EventEmitter<FunnelPointFocus>;

  protected override kind = 'Funnel chart';

  private get stages(): FunnelStage[] { return funnelStages(this.data); }
  protected override get readUnit(): string { return 'stage'; }
  protected override get points(): ChartPoint[] { return this.stages.map(({ label, value }) => ({ label, value })); }
  protected override get tableColumns(): string[] { return [this.categoryLabel, this.valueLabel, 'Share of the first stage', 'Share of the stage before']; }
  protected override get tableRows(): string[][] {
    const share = (stage: FunnelStage, i: number, part: 'ofFirst' | 'ofBefore'): string => (i ? percent(stage[part]) : '');
    return this.stages.map((stage, i) => [stage.label, formatValue(stage.value, this.fmt), share(stage, i, 'ofFirst'), share(stage, i, 'ofBefore')]);
  }

  // One row for each stage, so the height follows the number of stages.
  override get height(): number { return TOP * 2 + this.stages.length * (ROW[this.size] ?? ROW.md); }

  // The shares of a stage in words, or null when it has none. The second stage has only one, because the stage before it is the first.
  private shares({ ofFirst, ofBefore }: FunnelStage, i: number): string | null {
    if (ofFirst === null) return null;
    const first = `${percent(ofFirst)} of the first stage`;
    return i > 1 && ofBefore !== null ? `${first}, ${percent(ofBefore)} of the stage before` : first;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const stage = this.stages[i];
    if (!stage) return null;
    const value = formatValue(stage.value, this.fmt);
    const shares = this.shares(stage, i);
    return { label: stage.label, value: shares ? `${value}, ${shares}` : value };
  }

  protected override renderTooltip(): VNode | null {
    const stage = this.stages[this.active];
    if (!stage) return null;
    const shares = this.shares(stage, this.active);
    return (
      <div class="bx-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="bx-chart-tooltip__value">{formatValue(stage.value, this.fmt)}</span>
        <span class="bx-chart-tooltip__label">{stage.label}</span>
        {shares ? <span class="bx-chart-tooltip__label">{shares}</span> : null}
      </div>
    );
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const stage = this.activeChanged() ? this.stages[this.active] : undefined;
    if (stage) this.bxPointFocus.emit({ index: this.active, label: stage.label, value: stage.value });
  }

  private measure(w: number): FunnelPlot {
    const { stages } = this;
    const values = stages.map(({ value }) => value);
    const largest = Math.max(0, ...values.map((v) => v ?? 0));
    const text = (v: number | null): string => formatValue(v, { ...this.fmt, compact: largest >= 100000 });
    const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * NAME_SHARE) / (FONT * GLYPH))));
    const lines = stages.map(({ label }) => wrapLabel(label, maxChars));
    const left = Math.max(0, ...lines.flat().map((line) => textWidth(line))) + SIDE_GAP;
    const right = w - Math.max(0, ...stages.flatMap(({ value, ofFirst }) => [textWidth(text(value)) * 1.1, textWidth(this.shareText(ofFirst))])) - SIDE_GAP;
    const width = (i: number): number | null => {
      const value = values[i] ?? null;
      if (value === null) return null;
      return value > 0 ? Math.max(SMALLEST_BAR, (value / largest) * Math.max(0, right - left)) : 0;
    };
    return { stages, lines, left, right, text, width, center: (left + right) / 2, band: bandScale(stages.length, [TOP, this.height - TOP], { padding: 0.36, maxMark: 48 }) };
  }

  private shareText(share: number | null): string { return share === null ? '' : `${percent(share)} of first`; }

  protected override renderPlot(w: number): VNode | null {
    if (!this.stages.length) return null;
    const m = this.measure(w);
    return (
      <Fragment>
        {m.stages.map((stage, i) => this.renderStage(m, stage, i))}
      </Fragment>
    );
  }

  // One stage: its hit area, its name, its bar, the slope down to the next stage, and its value with its share.
  private renderStage(m: FunnelPlot, stage: FunnelStage, i: number): VNode {
    const { band } = m;
    const active = i === this.active;
    const width = m.width(i);
    const middle = band.center(i);
    const top = middle - band.mark / 2;
    const share = this.shareText(stage.ofFirst);
    if (active) this.anchor = { x: m.center, y: top, below: top + band.mark, half: (width ?? 0) / 2 };
    return (
      <Fragment>
        <rect class={`bx-chart-axis__hit ${active ? 'bx-chart-axis__hit--active' : ''}`} x="0" y={band.start(i)} width={this.width} height={band.band}
          rx="4" onPointerEnter={() => { this.active = i; }}></rect>
        {this.renderName(m, i, active)}
        {this.renderSlope(m, i)}
        {width ? <rect class={`bx-funnel-chart__bar bx-funnel-chart__bar--s${this.color}`} x={m.center - width / 2} y={top} width={width} height={band.mark}
          rx="2" pointer-events="none"></rect> : null}
        <text class="bx-chart-axis__value" x={m.right + SIDE_GAP} y={middle} dy={share ? '-0.28em' : '0.32em'} pointer-events="none">{m.text(stage.value)}</text>
        {share ? <text class="bx-chart-axis__tick" x={m.right + SIDE_GAP} y={middle} dy="1.1em" pointer-events="none">{share}</text> : null}
      </Fragment>
    );
  }

  private renderName({ lines, band }: FunnelPlot, i: number, active: boolean): VNode {
    const name = lines[i] ?? [];
    return (
      <text class={`bx-chart-axis__category ${active ? 'bx-chart-axis__category--active' : ''}`} x="0" y={band.center(i)} pointer-events="none">
        {name.map((line, n) => <tspan x="0" dy={n ? '1.2em' : name.length > 1 ? '-0.28em' : '0.32em'}>{line}</tspan>)}
      </text>
    );
  }

  // The slope joins a bar to the bar of the next stage, so the eye follows the loss between them.
  private renderSlope({ band, center, width }: FunnelPlot, i: number): VNode | null {
    const [upper, lower] = [width(i), width(i + 1)];
    if (upper === null || lower === null || i + 1 >= this.stages.length) return null;
    const [y0, y1] = [band.center(i) + band.mark / 2, band.center(i + 1) - band.mark / 2];
    return (
      <path class={`bx-funnel-chart__slope bx-funnel-chart__bar--s${this.color}`} pointer-events="none"
        d={`M${center - upper / 2},${y0} L${center + upper / 2},${y0} L${center + lower / 2},${y1} L${center - lower / 2},${y1} Z`}></path>
    );
  }
}
