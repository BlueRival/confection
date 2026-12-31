// Implements components/status-strip/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and status strip classes inside its shadow root.
import { ChartEmpty } from '../../../shared/chart-parts/chart-parts.empty';
import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { GAP, STATUS, ALL_STATUSES, blocksOf, isInDay, layoutOf, outline, periodOf, rangesOf, room, touching } from './status-strip.helpers';
import { endText, endsOf, insideOf, momentOf, momentText, readableStep, shortName, spansOf, writtenMoment } from './status-strip.time';
import type { Span, StripBlock, StripLayout, StripPeriod, StripRange, StripView } from './status-strip.types';
import type { StripStatus, StripStep } from '../../../shared/setting-types';
import { dateFormat } from '../../../shared/language/formats';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The most ranges that a reading names, before it only counts the others.
const MOST_READ = 3;

/**
 * A row of small blocks that shows the status of a service over time: 90 days of uptime, a year by day, or one day by minute. The page gives the period and only the
 * ranges that were not operational, exact to the minute: `data` is [{ start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage', note }]. `step` says
 * how much time a block stands for, and `finest` how far a person can open a block. A block shows the worst status inside it, by a height and a color. A narrow
 * container wraps the blocks into rows.
 *
 * @part figure - The figure that holds the legend, the strip, the summary, and the data table.
 * @part breadcrumb - The way back to the periods that lead to the one that is open.
 * @part hint - The line that says that a block can be opened.
 * @part legend - The key of the statuses.
 * @part plot - The focusable strip.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-status-strip',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    'status-strip.css',
    '../../../shared/skeleton-shape.css',
    '../../../shared/chart-empty.css',
    'status-strip.host.css',
  ],
  shadow: true,
})
export class CfStatusStrip extends CfRowChart {
  @Element() host!: HTMLElement;

  /** The first moment of the strip: a day, `2026-08-03`, or a time, `2026-08-03T14:00Z`. Without it, the strip starts with its first range. */
  @Prop() start = '';
  /** The end of the strip: a day, which is part of it, or a time. Without it, the strip ends with its last range. */
  @Prop() end = '';
  /** How much time one block stands for. A step that would give more than 1,500 blocks becomes the next longer one. */
  @Prop() step: StripStep = 'day';
  /** The shortest step that a person can open: with `minute`, a day opens into its hours, and an hour into its minutes. Without it, blocks do not open. */
  @Prop() finest?: StripStep;
  /** Draws the legend alone. A page with a strip for each of several services shows one legend, and gives the strips `hide-legend`, which also hides the line that says that a block opens. */
  @Prop() legendOnly = false;
  /** The statuses that the page uses, in the order of the legend. A range with another status is left out. Without a list, all five are used. */
  @Prop() statuses?: StripStatus[];
  /** The period that is open, as the starts of the blocks that lead to it: `['2026-09-08', '2026-09-08T02:00Z']`. An empty list shows the whole strip. */
  @Prop({ mutable: true }) path: string[] = [];
  /** The heading shown when there is nothing to show. Without it, the text `noStatusHistory` of the language of the page: "No status history yet" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';

  /** When a person opens a block, or goes back to a longer period. detail: { path, start, end, step }. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<StripPeriod>;

  protected override kind: TextKey = 'statusStrip';
  private movesFocus = false;
  // Worked out once for each render, because a day has 1,440 minutes.
  private views: StripView[] = [];
  private blocks: StripBlock[] = [];
  private ranges: StripRange[] = [];
  private shape: StripLayout = layoutOf(0, 0, 'day', 0);

  // The whole strip, and each period that the path opens inside the one before it.
  private viewsOf(whole: Span): StripView[] {
    const views: StripView[] = [{ ...whole, step: readableStep(this.step, whole) }];
    for (const start of this.path ?? []) {
      const [outer] = views.slice(-1);
      const step = outer && this.finest && insideOf(outer.step, this.finest);
      const at = momentOf(start, 'start');
      const block = outer && spansOf(outer, this.reader).find(({ from, to }) => from <= at && at < to);
      if (!step || !block) {
        break;
      }
      views.push({ ...block, step });
    }
    return views;
  }

  private get view(): StripView | undefined {
    return this.views.at(-1);
  }
  private get opens(): boolean {
    return this.view !== undefined && this.finest !== undefined && insideOf(this.view.step, this.finest) !== undefined;
  }

  override componentWillRender(): void {
    const whole = periodOf(this.start, this.end, this.data ?? []);
    this.views = whole ? this.viewsOf(whole) : [];
    this.ranges = whole ? rangesOf(this.data ?? [], whole.to, this.statuses ?? ALL_STATUSES) : [];
    const { view } = this;
    this.blocks = view ? blocksOf(spansOf(view, this.reader), this.ranges) : [];
    const longest = view ? shortName(this.reader, view.to - 1, view).length : 0;
    this.shape = layoutOf(this.blocks.length, this.width, view?.step ?? 'day', longest);
    super.componentWillRender();
  }

  override get height(): number {
    const { rows, stride } = this.shape;
    return this.blocks.length ? rows * stride - (this.isDense ? 0 : 10) : 0;
  }
  private get isDense(): boolean {
    return this.shape.gutter > 0;
  }

  // The name of a block, or of a period: "October 2026", "September 8, 2026", "September 8, 2026, 2:00 a.m. UTC".
  private nameOf({ from, to }: Span, step: StripStep): string {
    if (step === 'week') {
      const [first, last] = endsOf(this.reader, { from, to }, true);
      return textOf(this.host, 'fromTo', { from: first, to: last });
    }
    if (step === 'year' || step === 'month') {
      return dateFormat(this.reader, step).format(from);
    }
    return momentText(this.reader, from, step !== 'day');
  }

  protected override get points(): ChartPoint[] {
    const step = this.view?.step ?? 'day';
    return this.blocks.map((block) => ({ label: this.nameOf(block, step), at: writtenMoment(block.from, step), value: null }));
  }

  // The table holds the ranges, exact to the minute, and not the blocks.
  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'start'), textOf(this.host, 'end'), textOf(this.host, 'status'), textOf(this.host, 'note')];
  }
  protected override get tableRows(): string[][] {
    const { view } = this;
    if (!view) {
      return [];
    }
    const inside = touching(this.ranges, view);
    const all = inside.length > 0 ? inside : [{ ...view, status: 'operational', note: '', ongoing: false }];
    return all.map(({ from, to, status, note, ongoing }) => [
      momentText(this.reader, from),
      ongoing ? textOf(this.host, 'ongoing') : endText(this.reader, to),
      this.statusName(status),
      note || textOf(this.host, 'none'),
    ]);
  }
  protected override get rowNotes(): string[] {
    return [];
  }

  private statusName(status: string): string {
    return textOf(this.host, STATUS.get(status)?.label ?? 'noData');
  }

  // When a range was, and what happened.
  private lineOf(range: StripRange, namesStatus: boolean): string {
    const { view } = this;
    const inDay = view !== undefined && isInDay(range, view.step);
    const [from, to] = endsOf(this.reader, range, !inDay);
    const span = from === to ? from : textOf(this.host, 'fromTo', { from, to });
    const when = range.ongoing ? textOf(this.host, 'sinceTime', { time: momentText(this.reader, range.from) }) : span;
    return [namesStatus ? this.statusName(range.status) : '', when, range.note.replace(/\.$/, '')].filter((text) => text !== '').join('. ');
  }
  private linesOf({ ranges }: StripBlock): string[] {
    const lines = ranges.slice(0, MOST_READ).map((range) => this.lineOf(range, ranges.length > 1));
    const others = ranges.length - lines.length;
    return others > 0 ? [...lines, textOf(this.host, 'andMore', { count: others })] : lines;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const block = this.blocks[i];
    const label = this.points[i]?.label;
    return block && label !== undefined ? { value: [this.statusName(block.status), ...this.linesOf(block)].join('. '), label } : null;
  }

  private open(path: readonly string[]): void {
    this.active = -1;
    this.movesFocus = true;
    this.path = [...path];
    const whole = periodOf(this.start, this.end, this.data ?? []);
    const view = whole && this.viewsOf(whole).at(-1);
    if (view) {
      const { from, to, step } = view;
      this.cfOpen.emit({ path: [...path], start: writtenMoment(from), end: writtenMoment(to, 'minute'), step });
    }
  }
  // Opens the block that is being read.
  private readonly openBlock = (): boolean => {
    const { view } = this;
    const block = this.blocks[this.active];
    if (!view || !block || !this.opens) {
      return false;
    }
    this.open([...this.path.slice(0, this.views.length - 1), writtenMoment(block.from, view.step)]);
    return true;
  };

  // The link of a period is gone once that period shows, so the focus goes to the strip.
  override componentDidRender(): void {
    super.componentDidRender();
    if (this.movesFocus) {
      this.movesFocus = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="plot"]')?.focus();
    }
  }

  protected override handleKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.openBlock()) {
      event.preventDefault();
      return;
    }
    const { perRow } = this.shape;
    const move = new Map([
      ['ArrowRight', 1],
      ['ArrowLeft', -1],
      ['ArrowDown', perRow],
      ['ArrowUp', -perRow],
    ]).get(event.key);
    if (move === undefined) {
      super.handleKey(event);
      return;
    }
    this.active = this.active < 0 ? 0 : Math.max(0, Math.min(this.blocks.length - 1, this.active + move));
    event.preventDefault();
  }

  // The width of a block with the gap after it.
  private get pitch(): number {
    return (this.width - this.shape.gutter) / this.shape.perRow;
  }

  // The block under the pointer, from its place in the strip.
  private readonly pick = (event: MouseEvent): void => {
    const drawing = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!drawing) {
      return;
    }
    const box = drawing.getBoundingClientRect();
    const { perRow, rows, gutter, stride } = this.shape;
    const col = Math.floor((event.clientX - box.left - gutter) / this.pitch);
    const row = Math.floor((event.clientY - box.top) / stride);
    const i = row * perRow + col;
    this.active = col >= 0 && col < perRow && row >= 0 && row < rows && i < this.blocks.length ? i : -1;
  };
  private readonly openAt = (event: MouseEvent): void => {
    this.pick(event);
    this.openBlock();
  };

  private readonly goBack = (event: Event): void => {
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
    const level = /^#level-(\d+)$/.exec(link?.getAttribute('href') ?? '')?.[1];
    if (level !== undefined) {
      event.preventDefault();
      this.open(this.path.slice(0, Number(level)));
    }
  };

  // The way back, and the line that says that a block opens.
  private renderWay(): VNode | null {
    const { views } = this;
    const opens = this.opens && !this.hideLegend;
    const [whole] = views;
    if (!whole || (views.length === 1 && !opens)) {
      return null;
    }
    const [from, to] = endsOf(this.reader, whole, true);
    const names = [textOf(this.host, 'fromTo', { from, to }), ...views.slice(1).map((view, i) => this.nameOf(view, views[i]?.step ?? 'day'))];
    const trail = names.map((text, level) => (level < names.length - 1 ? { text, href: `#level-${level}` } : { text }));
    return (
      <div class="cf-status-strip__way">
        {trail.length > 1 ? <cf-breadcrumb part="breadcrumb" trail={trail} onClick={this.goBack}></cf-breadcrumb> : null}
        {opens ? (
          <p class="cf-status-strip__hint" part="hint">
            {textOf(this.host, 'choosePart')}
          </p>
        ) : null}
      </div>
    );
  }
  protected override renderBody(): VNode[] {
    return [this.renderWay(), ...super.renderBody()].filter((node): node is VNode => node !== null);
  }

  protected override renderLegend(): VNode {
    const used: string[] = [...(this.statuses ?? ALL_STATUSES), ...(this.ranges.some(({ status }) => status === 'nodata') ? ['nodata'] : [])];
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'status')}>
        {used.map((status) => (
          <li class="cf-legend__item">
            <svg class="cf-status-strip__key" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
              {this.renderBlocks(status, outline(status, 1, 1, [8, 14]), room(status, 1, 1, [8, 14]))}
            </svg>
            <span class="cf-legend__label">{this.statusName(status)}</span>
          </li>
        ))}
      </ul>
    );
  }

  override renderLoaded(): VNode {
    if (this.legendOnly) {
      return this.renderLegend();
    }
    if (!this.blocks.length) {
      return <ChartEmpty size="sm" heading={this.emptyHeading ?? textOf(this.host, 'noStatusHistory')} text={this.emptyText} icon="clock" />;
    }
    return super.renderLoaded();
  }

  protected override renderTooltip(): VNode | null {
    const block = this.blocks[this.active];
    if (!block) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{this.statusName(block.status)}</span>
        <span class="cf-chart-tooltip__label">{this.points[this.active]?.label}</span>
        {this.linesOf(block).map((line) => (
          <span class="cf-chart-tooltip__label">{line}</span>
        ))}
        {this.renderNoteLine()}
      </div>
    );
  }

  // The place of a block: the start of its room, and the top of its row.
  private placeOf(i: number): { x: number; y: number } {
    const { perRow, gutter, stride } = this.shape;
    return { x: gutter + (i % perRow) * this.pitch, y: Math.floor(i / perRow) * stride };
  }

  protected override renderPlot(w: number, plotH: number): VNode {
    const { block, rows } = this.shape;
    const wide = Math.max(2, this.pitch - GAP);
    // One path for each status, however many blocks it has.
    const paths = new Map<string, readonly [string, string]>();
    for (const [i, { status }] of this.blocks.entries()) {
      const { x, y } = this.placeOf(i);
      const [marks, rooms] = paths.get(status) ?? ['', ''];
      paths.set(status, [marks + outline(status, x, y, [wide, block]), rooms + room(status, x, y, [wide, block])]);
    }
    return (
      <Fragment>
        <rect
          class={{ 'cf-chart-axis__hit': true, 'cf-status-strip__hit--opens': this.opens }}
          x="0"
          y="0"
          width={w}
          height={plotH}
          onPointerMove={this.pick}
          onPointerDown={this.pick}
          onClick={this.openAt}
        ></rect>
        {[...paths].map(([status, [marks, rooms]]) => this.renderBlocks(status, marks, rooms))}
        {Array.from({ length: rows }, (_, row) => (this.isDense ? this.renderRowName(row) : this.renderRowEnds(row, wide)))}
        {this.renderActive(wide)}
      </Fragment>
    );
  }

  private renderBlocks(status: string, marks: string, rooms: string): VNode {
    const name = `cf-status-strip__block cf-status-strip__block--${status}`;
    return (
      <Fragment>
        {rooms ? <path class={`${name} cf-status-strip__block--room`} d={rooms}></path> : null}
        <path class={name} d={marks}></path>
      </Fragment>
    );
  }

  private renderActive(wide: number): VNode | null {
    if (this.active < 0) {
      return null;
    }
    const { x, y } = this.placeOf(this.active);
    const space = this.isDense ? 1 : 3;
    this.anchor = { x: x + wide / 2, y, below: y + this.shape.block, half: wide / 2 };
    return <rect class="cf-status-strip__active" x={x - 1} y={y - space} width={wide + 2} height={this.shape.block + 2 * space} rx={space}></rect>;
  }

  private nameAt(i: number): string {
    const [block, { view }] = [this.blocks[i], this];
    return block && view ? shortName(this.reader, block.from, view) : '';
  }

  // The name of the first block of a dense row, before the row.
  private renderRowName(row: number): VNode {
    const { perRow, block, stride } = this.shape;
    return (
      <text class="cf-chart-axis__category" x="0" y={row * stride + block - 2} data-under-tooltip>
        {this.nameAt(row * perRow)}
      </text>
    );
  }

  // The names of the first and the last block of a tall row, under the row.
  private renderRowEnds(row: number, wide: number): VNode {
    const { perRow, block, stride } = this.shape;
    const first = row * perRow;
    const last = Math.min(this.blocks.length, first + perRow) - 1;
    const y = row * stride + block + 20;
    return (
      <Fragment>
        <text class="cf-chart-axis__category" x="0" y={y}>
          {this.nameAt(first)}
        </text>
        {last - first > 1 ? (
          <text class="cf-chart-axis__category" x={this.placeOf(last).x + wide} y={y} text-anchor="end">
            {this.nameAt(last)}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
