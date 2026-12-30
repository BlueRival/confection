// Implements components/treemap/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and treemap classes inside its shadow root.
import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { formatValue, GLYPH } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { fitLines } from '../../../shared/chart-parts/chart-parts';
import { COMBINED, FONT, HEIGHTS, GROUP_GAP, LEAF_GAP, PAD, LINE, NAME_LINES, rowsAt, squarify, treemapGroups } from './treemap.helpers';
import type { Rect, TreemapGroup, TreemapPath, TreemapPoint } from './treemap.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

const roomFor = (n: number): number => n * LINE + 2 * PAD - 4;

/**
 * A chart that shows parts of a whole as nested rectangles, with area in proportion to value. `data` is a flat list, [{ label, value }], or a list of
 * groups, [{ label, children: [...] }], where a child can have children of its own, to any depth. The chart shows two levels at a time: the groups, each with one
 * color and a legend entry, and the tiles inside them. A click or the Enter key on a tile opens its group, and the breadcrumb leads back. More than 8 groups are
 * combined: the 7 largest stay and the rest become "Other", which opens too.
 *
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part breadcrumb - The way back to the groups that lead to the one that is open.
 * @part hint - The line that says that a part can be opened.
 * @part legend - The groups, each with its total.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-treemap',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    'treemap.css',
    '../../../shared/skeleton-shape.css',
    'treemap.host.css',
  ],
  shadow: true,
})
export class CfTreemap extends CfRowChart {
  @Element() host!: HTMLElement;

  /** The name of the item column in the table of the data. Without it, the text `item` of the language of the page: "Item" in English. */
  @Prop() itemLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** The group that is open, as the labels that lead to it: `['Storefront', 'Databases']`. An empty list shows the whole, and an empty label is the group "Other". */
  @Prop({ mutable: true }) path: string[] = [];

  /** When a person opens a group, or goes back to one. detail: { path }. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<TreemapPath>;

  private movesFocus = false;

  protected override kind: TextKey = 'treemap';

  override get height(): number {
    return HEIGHTS[this.size] ?? HEIGHTS.md;
  }

  // The groups of the level that is open.
  private get groups(): TreemapGroup[] {
    return treemapGroups(rowsAt(this.data ?? [], this.path ?? []).rows, textOf(this.host, 'other'));
  }
  // The whole, whatever is open: a share stays the same when its group opens.
  private get total(): number {
    return treemapGroups(this.data ?? [], '').reduce((sum, g) => sum + g.total, 0);
  }

  private open(path: readonly string[]): void {
    this.active = -1;
    this.movesFocus = true;
    this.path = [...path];
    this.cfOpen.emit({ path: [...path] });
  }
  private openTile(point: TreemapPoint | undefined): boolean {
    if (point?.opens === undefined) {
      return false;
    }
    this.open([...rowsAt(this.data ?? [], this.path ?? []).path, point.opens]);
    return true;
  }

  protected override handleKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.openTile(this.points[this.active])) {
      event.preventDefault();
      return;
    }
    super.handleKey(event);
  }

  // The link of a level is gone once that level shows, so the focus goes to the drawing.
  override componentDidRender(): void {
    super.componentDidRender();
    if (this.movesFocus) {
      this.movesFocus = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="plot"]')?.focus();
    }
  }

  // Every tile in reading order: group by group, largest first.
  protected override get points(): TreemapPoint[] {
    const total = this.total;
    return this.groups.flatMap((g) =>
      g.leaves.map((l) => ({
        label: g.flat ? l.label : `${l.label}, ${g.label}`,
        name: l.label,
        at: l.label,
        series: g.label,
        key: g.label,
        group: g.label,
        slot: g.slot,
        value: l.value,
        share: total ? (l.value / total) * 100 : 0,
        ...(g.flat ? {} : { opens: g.key }),
      })),
    );
  }

  protected override get tableColumns(): string[] {
    return [this.itemLabel ?? textOf(this.host, 'item'), this.valueLabel ?? textOf(this.host, 'value'), textOf(this.host, 'shareOfTotal')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt), formatValue(p.share, { format: 'percent' })]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return {
      value: formatValue(p.value, this.fmt),
      label: textOf(this.host, 'shareOfAll', { label: p.label, share: formatValue(p.share, { format: 'percent' }) }),
    };
  }

  private readonly goBack = (event: Event): void => {
    const link = event.composedPath().find((node): node is HTMLAnchorElement => node instanceof HTMLAnchorElement);
    const level = /^#level-(\d+)$/.exec(link?.getAttribute('href') ?? '')?.[1];
    if (level !== undefined) {
      event.preventDefault();
      this.open(this.path.slice(0, Number(level)));
    }
  };

  // The way back, and the line that says that there is more inside.
  private renderWay(): VNode | null {
    const { path } = rowsAt(this.data ?? [], this.path ?? []);
    const opens = this.groups.some(({ flat }) => !flat);
    if (path.length === 0 && !opens) {
      return null;
    }
    const names = [textOf(this.host, 'wholeTreemap'), ...path.map((key) => (key === COMBINED ? textOf(this.host, 'other') : key))];
    const trail = names.map((text, level) => (level < path.length ? { text, href: `#level-${level}` } : { text }));
    return (
      <div class="cf-treemap__way">
        {path.length > 0 ? <cf-breadcrumb part="breadcrumb" trail={trail} onClick={this.goBack}></cf-breadcrumb> : null}
        {opens ? (
          <p class="cf-treemap__hint" part="hint">
            {textOf(this.host, 'choosePart')}
          </p>
        ) : null}
      </div>
    );
  }

  protected override renderBody(): VNode[] {
    return [this.renderWay(), ...super.renderBody()].filter((node): node is VNode => node !== null);
  }

  protected override renderLegend(): VNode | null {
    const groups = this.groups;
    if (groups.length < 2 || groups.every((g) => g.flat)) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'groups')}>
        {groups.map((g) => (
          <li class="cf-legend__item">
            <span
              class={`cf-legend__swatch ${g.slot === 'other' ? 'cf-treemap__key--other' : `cf-legend__swatch--${g.slot}`}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{g.label}</span>
            <span class="cf-legend__value">{formatValue(g.total, { ...this.fmt, compact: g.total >= 10000 })}</span>
          </li>
        ))}
      </ul>
    );
  }

  // The rectangle of every tile, in the order of `points`.
  private tiles(w: number, plotH: number): Rect[] {
    const groups = this.groups;
    const boxes = squarify(
      groups.map((g) => g.total),
      { x: 0, y: 0, w, h: plotH },
    );
    return groups.flatMap((g, gi) => {
      const b = boxes[gi] ?? { x: 0, y: 0, w: 0, h: 0 };
      const inner = { x: b.x + GROUP_GAP / 2, y: b.y + GROUP_GAP / 2, w: Math.max(0, b.w - GROUP_GAP), h: Math.max(0, b.h - GROUP_GAP) };
      return squarify(
        g.leaves.map((l) => l.value),
        inner,
      ).map((r) => ({
        x: r.x + LEAF_GAP / 2,
        y: r.y + LEAF_GAP / 2,
        w: Math.max(0, r.w - LEAF_GAP),
        h: Math.max(0, r.h - LEAF_GAP),
      }));
    });
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const rects = this.tiles(w, plotH);
    return <Fragment>{pts.map((p, i) => this.renderTile(p, i, rects[i] ?? { x: 0, y: 0, w: 0, h: 0 }))}</Fragment>;
  }

  // One tile, with its name and its amount when they fit.
  private renderTile(p: TreemapPoint, i: number, r: Rect): VNode {
    const active = i === this.active;
    if (active) {
      this.anchor = { x: r.x + r.w / 2, y: r.y + Math.min(r.h, 40) };
    }
    const label = `cf-treemap__label cf-treemap__label--${p.slot === 'other' ? 'other' : `s${p.slot}`}`;
    // A name shows whole in at most 2 lines or not at all: its value stays in the data table. The amount shows below the name when the tile is tall enough for it
    // and it fits the width.
    const chars = Math.floor((r.w - 2 * PAD) / (FONT * GLYPH));
    const lines = fitLines(p.name, chars, NAME_LINES);
    const amount = formatValue(p.value, { ...this.fmt, compact: true });
    const showName = lines !== null && r.h >= roomFor(lines.length);
    const showAmount = lines !== null && showName && r.h >= roomFor(lines.length + 1) && amount.length <= chars;
    return (
      <Fragment>
        <rect
          class={`cf-treemap__tile cf-treemap__tile--${p.slot === 'other' ? 'other' : `s${p.slot}`} ${active ? 'cf-treemap__tile--active' : ''} ${p.opens === undefined ? '' : 'cf-treemap__tile--opens'}`}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          rx="2"
          onPointerEnter={() => {
            this.active = i;
          }}
          onClick={() => this.openTile(p)}
        ></rect>
        {showName && lines ? (
          <text class={`cf-treemap__name ${label}`} x={r.x + PAD} y={r.y + PAD + 10} pointer-events="none">
            {lines.map((line, n) => (
              <tspan x={r.x + PAD} dy={n ? LINE : 0}>
                {line}
              </tspan>
            ))}
          </text>
        ) : null}
        {showAmount && lines ? (
          <text class={`cf-treemap__amount ${label}`} x={r.x + PAD} y={r.y + PAD + 10 + lines.length * LINE} pointer-events="none">
            {amount}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
