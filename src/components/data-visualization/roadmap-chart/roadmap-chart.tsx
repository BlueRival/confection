// Implements components/roadmap-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, reference line, and roadmap chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { referenceLine } from '../../../shared/chart-parts/chart-parts';
import { HEADER, layoutOf, orderedOf, quarter, quarterLabel, rangeOf, statusOf, textBoxes, todayX } from './roadmap-chart.helpers';
import { barOf, laneHead, quarterGrid, quarterLabels, statusKey, statusWords } from './roadmap-chart.parts';
import type { RoadmapInitiative, RoadmapLane, RoadmapLayout, RoadmapPointFocus } from './roadmap-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The distance in px within which a bar is picked by the pointer.
const REACH = 24;

/**
 * A quarter-based view of initiatives in lanes, such as the work of a platform team across 6 quarters. `lanes` is
 * [{ key, label }]. `initiatives` is [{ id, label, lane, start, end, status }], with `start` and `end` as quarters such as
 * `2026-Q4` and `status` as `planned`, `in-progress`, or `done`. Status shows as a shape, the bar style, and a word.
 * A narrow container turns the lanes into sections and puts each name above its bar.
 *
 * @fires cf-point-focus - When an initiative becomes the active reading, by pointer or keyboard. detail: { index, ...initiative }.
 * @part figure - The figure that holds the key, the plot, the summary, and the data table.
 * @part legend - The key of the 3 statuses.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 * @part reference-line - The line that marks today.
 */
@Component({
  tag: 'cf-roadmap-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    'roadmap-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'roadmap-chart.host.css',
  ],
  shadow: true,
})
export class CfRoadmapChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The rows that group the bars, each with a key and a label. */
  @Prop() lanes: RoadmapLane[] = [];
  /** The bars of the roadmap, each with an id, a label, a lane, a start, an end, and a status. */
  @Prop() initiatives: RoadmapInitiative[] = [];
  /** The first quarter shown, such as 2026-Q4. The default is the earliest start. */
  @Prop() from = '';
  /** The last quarter shown, such as 2027-Q1. The default is the latest end. */
  @Prop() to = '';
  /** The date that Today marks, as YYYY-MM-DD. The default is the current date. */
  @Prop() today = '';
  /** The heading shown when there is nothing to show. Without it, the text `noInitiatives` of the language of the page: "No initiatives on the roadmap" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';
  /** When an initiative becomes the active reading, by pointer or keyboard. detail: { index, ...initiative }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<RoadmapPointFocus>;

  protected override kind: TextKey = 'roadmapChart';

  private readonly onPick = (event: PointerEvent): void => this.pick(event);

  private get laneList(): RoadmapLane[] {
    return this.lanes ?? [];
  }
  private get hasData(): boolean {
    return (this.initiatives ?? []).length > 0 && this.laneList.length > 0;
  }
  // Initiatives in reading order: by lane, then by start.
  private get ordered(): RoadmapInitiative[] {
    return orderedOf(this.laneList, this.initiatives ?? []);
  }
  private layout(w: number): RoadmapLayout {
    return layoutOf(this.laneList, this.initiatives ?? [], {
      range: rangeOf(this.initiatives ?? [], this.from, this.to),
      w,
      words: statusWords(this.host),
    });
  }

  // Read only while the plot draws, which renderLoaded reaches only with data.
  override get height(): number {
    return this.layout(this.width).bottom + 4;
  }

  protected override get points(): ChartPoint[] {
    return this.ordered.map((i) => ({ label: i.label, value: null }));
  }
  protected override get tableColumns(): string[] {
    return ['initiative', 'lane', 'start', 'end', 'status'].map((key) => textOf(this.host, key));
  }
  protected override get tableRows(): string[][] {
    const lane = (key: string): string => this.laneList.find((l) => l.key === key)?.label ?? key;
    return this.ordered.map((i) => [
      i.label,
      lane(i.lane),
      quarterLabel(quarter(i.start)),
      quarterLabel(quarter(i.end)),
      statusWords(this.host)[statusOf(i)],
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const item = this.ordered[i];
    if (!item) {
      return null;
    }
    const lane = this.laneList.find((l) => l.key === item.lane)?.label ?? '';
    const span =
      quarter(item.start) === quarter(item.end)
        ? quarterLabel(quarter(item.start))
        : textOf(this.host, 'fromTo', { from: quarterLabel(quarter(item.start)), to: quarterLabel(quarter(item.end)) });
    return { value: `${statusWords(this.host)[statusOf(item)]}, ${span}`, label: `${item.label}, ${lane}` };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      this.cfPointFocus.emit({ index: this.active, ...this.ordered[this.active] });
    }
  }

  // The initiative nearest the pointer, within 24 px of its bar.
  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let best = -1;
    let bestD = REACH;
    for (const b of this.layout(this.width).bars) {
      const d = Math.hypot(Math.max(b.boxX - x, 0, x - (b.boxX + b.bw)), Math.max(b.by - y, 0, y - (b.by + b.bh)));
      if (d < bestD) {
        best = b.i;
        bestD = d;
      }
    }
    if (best !== this.active) {
      this.active = best;
    }
  }

  protected override renderLegend(): VNode | null {
    return this.hasData ? statusKey(this.host) : null;
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return (
        <cf-chart-empty-state
          size={this.size}
          heading={this.emptyHeading ?? textOf(this.host, 'noInitiatives')}
          text={this.emptyText}
          icon="calendar"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  private renderToday(l: RoadmapLayout): VNode | null {
    const at = todayX(this.today, l);
    return at === null
      ? null
      : referenceLine({
          axis: 'x',
          at,
          from: 24,
          to: l.bottom,
          label: textOf(this.host, 'today'),
          variant: 'today',
          bounds: [0, l.w],
          taken: textBoxes(l),
        });
  }

  protected override renderPlot(w: number): VNode {
    const l = this.layout(w);
    const active = l.bars.find((bar) => bar.i === this.active);
    if (active) {
      this.anchor = { x: Math.min(active.boxX + active.bw / 2, l.x1 - 30), y: active.by };
    }
    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y={HEADER}
          width={w}
          height={l.bottom - HEADER}
          onPointerMove={this.onPick}
          onPointerDown={this.onPick}
        ></rect>
        {l.blocks.map((b) => laneHead(b, l.compact, w))}
        {quarterGrid(l)}
        <line class="cf-chart-axis__baseline" x1={l.x0} x2={l.x1} y1={HEADER - 2 + 0.5} y2={HEADER - 2 + 0.5}></line>
        {this.renderToday(l)}
        {quarterLabels(l)}
        {l.bars.map((bar) => barOf(bar, l, bar.i === this.active))}
      </Fragment>
    );
  }
}
