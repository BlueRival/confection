import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { GLYPH, formatValue, wrapLabel } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { FONT, LABEL_GAP, SIDE_GAP, shareText, sideColumns, sideName, sideValue } from '../../../shared/chart-parts/chart-parts';
import { NARROWEST, ROW, TOP, bendsOf, funnelStages, sizesOf } from './funnel-chart.helpers';
import { FOOT, anchorOf, columnStage, headOf, headTexts, lossText, smoothStage } from './funnel-chart.parts';
import type { FunnelPlot, FunnelStage } from './funnel-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

type PlotTexts = Pick<FunnelPlot, 'stages' | 'turned' | 'text'>;

const shareCell = (stage: FunnelStage, i: number, part: 'ofFirst' | 'ofBefore'): string => (i ? shareText(stage[part]) : '');

/**
 * A chart that shows how many remain at each stage of a process, as columns or as one smooth shape whose size follows the values. `data` is
 * [{ label, value }], first stage first. Each stage also shows its share of the first stage, and how much is lost before the next one. A stage without
 * a value has no shape and reads "No data". In a narrow container the stages stand under each other.
 *
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-funnel-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../../../shared/chart-shades.css',
    'funnel-chart.css',
    '../../../shared/skeleton-shape.css',
    'funnel-chart.host.css',
  ],
  shadow: true,
})
export class CfFunnelChart extends CfRowChart {
  @Element() host!: HTMLElement;

  /** How the stages are drawn: `columns` with a slope from each to the next, or `smooth`, one shape that narrows from stage to stage. */
  @Prop({ reflect: true }) shape: 'columns' | 'smooth' = 'columns';
  /** The categorical color of all stages, from 1 to 8. Without it, columns take color 1, and the smooth shape takes shades of the scale of the palette. */
  @Prop() color?: number;
  /** The name of the column of stages in the table of the data. Without it, the text `stage` of the language of the page: "Stage" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  protected override kind: TextKey = 'funnelChart';

  private get stages(): FunnelStage[] {
    return funnelStages(this.data);
  }
  protected override get readUnit(): TextKey {
    return 'unitStage';
  }
  protected override get points(): ChartPoint[] {
    return this.stages.map(({ label, value }) => ({ label, value }));
  }
  protected override get tableColumns(): string[] {
    return [
      this.categoryLabel ?? textOf(this.host, 'stage'),
      this.valueLabel ?? textOf(this.host, 'value'),
      textOf(this.host, 'shareOfFirstStage'),
      textOf(this.host, 'shareOfStageBefore'),
    ];
  }
  protected override get tableRows(): string[][] {
    return this.stages.map((stage, i) => [
      stage.label,
      formatValue(stage.value, this.fmt),
      shareCell(stage, i, 'ofFirst'),
      shareCell(stage, i, 'ofBefore'),
    ]);
  }

  // Beside each other the stages take the height of the size. In a narrow container they stand under each other, one row for each.
  private get turned(): boolean {
    return this.width < this.stages.length * NARROWEST;
  }
  override get height(): number {
    return this.turned ? TOP * 2 + this.stages.length * (ROW[this.size] ?? ROW.md) : super.height;
  }

  // The shares of a stage in words, or null when it has none. The second stage has only one, because the stage before it is the first.
  private shares({ ofFirst, ofBefore }: FunnelStage, i: number): string | null {
    if (ofFirst === null) {
      return null;
    }
    const first = textOf(this.host, 'ofFirstStage', { share: shareText(ofFirst) });
    return i > 1 && ofBefore !== null ? textOf(this.host, 'ofStageBefore', { first, share: shareText(ofBefore) }) : first;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const stage = this.stages[i];
    if (!stage) {
      return null;
    }
    const value = formatValue(stage.value, this.fmt);
    const shares = this.shares(stage, i);
    return { label: stage.label, value: shares ? `${value}, ${shares}` : value };
  }

  protected override renderTooltip(): VNode | null {
    const stage = this.stages[this.active];
    if (!stage) {
      return null;
    }
    const shares = this.shares(stage, this.active);
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{formatValue(stage.value, this.fmt)}</span>
        <span class="cf-chart-tooltip__label">{stage.label}</span>
        {shares ? <span class="cf-chart-tooltip__label">{shares}</span> : null}
      </div>
    );
  }

  private measure(w: number): FunnelPlot {
    const { stages, turned } = this;
    const large = stages.some(({ value }) => (value ?? 0) >= 100000);
    const text = (v: number | null): string => formatValue(v, { ...this.fmt, compact: large });
    const shared = { stages, turned, text };
    return turned ? this.measureRows(w, shared) : this.measureColumns(w, shared);
  }

  private measureColumns(w: number, shared: PlotTexts): FunnelPlot {
    const step = w / shared.stages.length;
    const lines = shared.stages.map(({ label }) => wrapLabel(label, Math.floor((step - LABEL_GAP) / (FONT * GLYPH))));
    const room = this.height - headOf(lines) - FOOT;
    const sizes = sizesOf(shared.stages, room);
    const base = headOf(lines) + (this.shape === 'smooth' ? room / 2 : room);
    return { ...shared, lines, step, start: 0, base, sizes, bends: bendsOf(sizes), right: w };
  }

  private measureRows(w: number, shared: PlotTexts): FunnelPlot {
    const { stages, text } = shared;
    const { lines, left, right } = sideColumns(w, {
      names: stages.map(({ label }) => label),
      values: stages.map(({ value }) => text(value)),
      shares: stages.map(({ ofFirst }) => this.ofFirstText(ofFirst)),
    });
    const room = Math.max(0, right - left);
    const sizes = sizesOf(stages, room);
    const base = this.shape === 'smooth' ? left + room / 2 : left;
    return { ...shared, lines, step: (this.height - TOP * 2) / stages.length, start: TOP, base, sizes, bends: bendsOf(sizes), right };
  }

  private ofFirstText(share: number | null): string {
    return share === null ? '' : textOf(this.host, 'shareOfFirst', { share: shareText(share) });
  }

  protected override renderPlot(w: number): VNode | null {
    if (!this.stages.length) {
      return null;
    }
    const m = this.measure(w);
    return <Fragment>{m.stages.map((stage, i) => this.renderStage(m, stage, i))}</Fragment>;
  }

  // One stage: its hit area, its texts, and its shape.
  private renderStage(m: FunnelPlot, stage: FunnelStage, i: number): VNode {
    const active = i === this.active;
    const from = m.start + i * m.step;
    if (active) {
      this.anchor = anchorOf(m, i, this.shape);
    }
    const texts = { name: m.lines[i] ?? [], value: m.text(stage.value), share: this.ofFirstText(stage.ofFirst), active };
    const place = m.turned ? { x: 0, y: from, width: this.width, height: m.step } : { x: from, y: 0, width: m.step, height: this.height };
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          {...place}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {m.turned ? (
          <Fragment>
            {sideName(texts.name, from + m.step / 2, active)}
            {sideValue(texts, m.right + SIDE_GAP, from + m.step / 2)}
          </Fragment>
        ) : (
          <Fragment>
            {headTexts(texts, from, headOf(m.lines))}
            {lossText(m, i, { y: this.height - FOOT / 3, shape: this.shape, options: this.fmt })}
          </Fragment>
        )}
        {this.shape === 'smooth' ? smoothStage(m, i, this.color) : columnStage(m, i, this.color ?? 1)}
      </Fragment>
    );
  }
}
