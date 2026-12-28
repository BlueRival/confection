// Draws an alluvial chart, also known as a Sankey diagram. The places come from alluvial-chart.helpers.ts, and the keyboard, the tooltip and the table from
// the base class of the charts.
import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChartFrame } from '../../../shared/chart-frame';
import { colorClass, formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { textWidth, wrapOrCut } from '../../../shared/chart-parts/chart-parts';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import { NODE_GAP, bandPath, circleIn, flowsIn, layOut, mostInAStage } from './alluvial-chart.helpers';
import type { AlluvialBand, AlluvialLayout, AlluvialNode, Flow } from './alluvial-chart.types';

const FONT = 12;
const LINE = 15;
/** The width of a character for each px of the font: in a name, and in an amount, whose figures are wider. */
const LETTER = 0.66;
const FIGURE = 0.72;
/** The width of an item, and the room between it and its name. */
const ITEM = 12;
const NAME_GAP = 6;
/** The names of the first and the last stage stand outside the flows, and take at most this part of the width each. */
const NAME_PART = 0.26;
/** The room for the names of the stages at the top, and the room at the top and the bottom for the name of a very small item. */
const STAGE_ROW = 24;
const EDGE = 8;

type Side = 'start' | 'end';
interface Label {
  readonly x: number;
  readonly side: Side;
  readonly room: number;
}

// The class with the color of an item.
const colorOf = ({ slot }: AlluvialNode): string => `cf-alluvial-chart__mark--${slot === 'other' ? slot : colorClass(slot)}`;

/**
 * A chart that shows how amounts flow from one stage to the next, such as where the budget of a year goes, or how customers move between plans. It is also
 * known as a Sankey diagram. `data` is a list of flows, [{ from, to, value }]. The stage of each item follows from the flows. For items that are in several
 * stages, each flow has the number of the `stage` it starts in, from 1.
 *
 * @fires cf-point-focus - When a flow becomes the active reading, by pointer or keyboard. detail: { index, from, to, value, share }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-alluvial-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'alluvial-chart.css',
    '../../../shared/skeleton-shape.css',
    'alluvial-chart.host.css',
  ],
  shadow: true,
})
export class CfAlluvialChart extends CfChartFrame {
  @Element() host!: HTMLElement;

  /** The flows to draw, as a list: where each one comes from, where it goes, and its value. `stage` is the stage it starts in, from 1, for items that are in more than one stage. */
  @Prop() data: Flow[] = [];
  /** The names of the stages, written above them, as a list. */
  @Prop() stages: string[] = [];
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a flow becomes the active reading, by pointer or keyboard. detail: { index, from, to, value, share }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    from: string;
    to: string;
    value: number;
    share: number;
  }>;

  protected override kind: TextKey = 'alluvialChart';

  // The data that was checked for a circle last, so that a mistake is told once.
  private checked: Flow[] | null = null;

  protected override get readUnit(): TextKey {
    return 'unitFlow';
  }

  private get flows(): Flow[] {
    const flows = flowsIn(this.data ?? []);
    return circleIn(flows) ? [] : flows;
  }

  private get stageRow(): number {
    return this.stages?.length ? STAGE_ROW : 0;
  }

  // A stage with many items makes the chart taller, so that every name has its own line.
  override get height(): number {
    return Math.max(super.height, mostInAStage(this.flows) * (NODE_GAP + FONT) + this.stageRow + 2 * EDGE);
  }

  private get layout(): AlluvialLayout {
    return layOut(this.flows, this.height - this.stageRow - 2 * EDGE);
  }

  // The name of an item, with the name of its stage when the stages have names: "Basic (January)".
  private fullName({ name, stage }: AlluvialNode): string {
    const named = this.stages?.[stage];
    return named ? `${name} (${named})` : name;
  }

  private flowText({ from, to }: AlluvialBand): string {
    return textOf(this.host, 'flow', { from: this.fullName(from), to: this.fullName(to) });
  }

  protected override get points(): ChartPoint[] {
    return this.layout.bands.map((band) => ({ label: this.flowText(band), value: band.value }));
  }

  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'from'), textOf(this.host, 'to'), this.valueLabel ?? textOf(this.host, 'value'), textOf(this.host, 'shareOfSource')];
  }
  protected override get tableRows(): string[][] {
    return this.layout.bands.map((band) => [
      this.fullName(band.from),
      this.fullName(band.to),
      formatValue(band.value, this.fmt),
      this.shareText(band),
    ]);
  }

  // The part of what leaves an item that this flow is.
  private share({ from, value }: AlluvialBand): number {
    const leaving = this.layout.bands.filter((band) => band.from.name === from.name && band.from.stage === from.stage);
    return (value / leaving.reduce((total, band) => total + band.value, 0)) * 100;
  }
  private shareText(band: AlluvialBand): string {
    return formatValue(this.share(band), { format: 'percent', reader: this.reader });
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const band = this.layout.bands[i];
    if (!band) {
      return null;
    }
    return {
      value: formatValue(band.value, this.fmt),
      label: textOf(this.host, 'shareOfWhole', { label: this.flowText(band), share: this.shareText(band), total: band.from.name }),
    };
  }

  override componentWillRender(): void {
    super.componentWillRender();
    if (this.checked === this.data) {
      return;
    }
    this.checked = this.data;
    const circle = circleIn(flowsIn(this.data ?? []));
    if (circle) {
      const flow = `"${circle.from}" to "${circle.to}"`;
      console.error(
        `cf-alluvial-chart: the flow from ${flow} leads back to an earlier stage, which this chart cannot draw. Give each flow a stage.`,
        this.host,
      );
    }
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const band = this.activeChanged() ? this.layout.bands[this.active] : undefined;
    if (band) {
      this.cfPointFocus.emit({ index: this.active, from: band.from.name, to: band.to.name, value: band.value, share: this.share(band) });
    }
  }

  private amountOf({ value }: AlluvialNode): string {
    return formatValue(value, { ...this.fmt, compact: value >= 10000 });
  }

  // The room for the names beside a stage: what the longest one takes, within the part of the width that they may have.
  private roomBeside(nodes: readonly AlluvialNode[], width: number): number {
    const widest = Math.max(0, ...nodes.map((node) => Math.max(textWidth(node.name, FONT, LETTER), textWidth(this.amountOf(node), FONT, FIGURE))));
    return Math.min(widest + NAME_GAP, Math.floor(width * NAME_PART));
  }

  // The left edge of the items of each stage.
  private columnsAt({ nodes, stages }: AlluvialLayout, width: number): number[] {
    const [first, last] = [0, stages - 1].map((stage) =>
      this.roomBeside(
        nodes.filter((node) => node.stage === stage),
        width,
      ),
    );
    const step = (width - (first ?? 0) - (last ?? 0) - ITEM) / Math.max(1, stages - 1);
    return Array.from({ length: stages }, (_, stage) => (first ?? 0) + stage * step);
  }

  // Where the name of an item goes: before the first stage, and after every other.
  private labelAt(stage: number, columns: readonly number[], width: number): Label {
    const x = columns[stage] ?? 0;
    if (stage === 0) {
      return { x: x - NAME_GAP, side: 'end', room: x - NAME_GAP };
    }
    const start = x + ITEM + NAME_GAP;
    return { x: start, side: 'start', room: (columns[stage + 1] ?? width) - start - (columns[stage + 1] === undefined ? 0 : NAME_GAP) };
  }

  protected override renderPlot(width: number): VNode | null {
    const layout = this.layout;
    if (!layout.bands.length) {
      return null;
    }
    const columns = this.columnsAt(layout, width);
    return (
      <Fragment>
        {this.renderStages(columns, width)}
        <g transform={`translate(0,${this.stageRow + EDGE})`}>
          {layout.bands.map((band, i) => this.renderFlow(band, i, columns))}
          {layout.nodes.map((node) => this.renderItem(node, columns[node.stage] ?? 0))}
          {layout.nodes.map((node) => this.renderName(node, this.labelAt(node.stage, columns, width)))}
        </g>
      </Fragment>
    );
  }

  private renderStages(columns: readonly number[], width: number): VNode[] {
    const step = columns.length > 1 ? (columns[1] ?? 0) - (columns[0] ?? 0) : width;
    return columns.map((x, stage) => {
      const edge = stage === 0 ? { x: 0, side: 'start' } : { x: width, side: 'end' };
      const place = stage === 0 || stage === columns.length - 1 ? edge : { x: x + ITEM / 2, side: 'middle' };
      return (
        <text class="cf-alluvial-chart__stage" x={place.x} y={LINE} text-anchor={place.side} data-under-tooltip>
          {wrapOrCut(this.stages?.[stage] ?? '', Math.floor(step / (FONT * LETTER)), 1)[0]}
        </text>
      );
    });
  }

  private renderFlow(band: AlluvialBand, i: number, columns: readonly number[]): VNode {
    const active = i === this.active;
    const ends = [(columns[band.from.stage] ?? 0) + ITEM, columns[band.to.stage] ?? 0] as const;
    if (active) {
      this.anchor = { x: (ends[0] + ends[1]) / 2, y: this.stageRow + EDGE + (band.y0 + band.y1 + band.thickness) / 2 };
    }
    return (
      <path
        class={{
          'cf-alluvial-chart__flow': true,
          [colorOf(band.from)]: true,
          'cf-alluvial-chart__flow--active': active,
          'cf-alluvial-chart__flow--behind': this.active >= 0 && !active,
        }}
        d={bandPath(band, ends)}
        onPointerEnter={() => {
          this.active = i;
        }}
      ></path>
    );
  }

  private renderItem(node: AlluvialNode, x: number): VNode {
    return <rect class={`cf-alluvial-chart__item ${colorOf(node)}`} x={x} y={node.y} width={ITEM} height={node.h} rx="2"></rect>;
  }

  // The lines of the name of an item, and its amount when there is room for it. A long name takes a second line before it is cut.
  private linesOf(node: AlluvialNode, room: number): { readonly name: string[]; readonly amount: string | null } {
    const fit = Math.floor((node.h + NODE_GAP - 4) / LINE);
    const name = wrapOrCut(node.name, Math.max(1, Math.floor(room / (FONT * LETTER))), fit >= 3 ? 2 : 1);
    const amount = this.amountOf(node);
    return { name, amount: fit > name.length && textWidth(amount, FONT, FIGURE) <= room ? amount : null };
  }

  // The name and the amount of an item, in the middle of its height.
  private renderName(node: AlluvialNode, { x, side, room }: Label): VNode {
    const { name, amount } = this.linesOf(node, room);
    const lines = name.length + (amount === null ? 0 : 1);
    const y = node.y + node.h / 2 + 4 - ((lines - 1) * LINE) / 2;
    return (
      <text class="cf-alluvial-chart__name" x={x} y={y} text-anchor={side} pointer-events="none" data-under-tooltip>
        {name.map((line, i) => (
          <tspan x={x} dy={i ? LINE : 0}>
            {line}
          </tspan>
        ))}
        {amount === null ? null : (
          <tspan class="cf-alluvial-chart__amount" x={x} dy={LINE}>
            {amount}
          </tspan>
        )}
      </text>
    );
  }
}
