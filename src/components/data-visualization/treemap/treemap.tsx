// Implements components/treemap/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and treemap classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue, GLYPH } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { fitLines } from '../../../shared/chart-parts/chart-parts';
import { FONT, HEIGHTS, GROUP_GAP, LEAF_GAP, PAD, LINE, NAME_LINES, squarify, treemapGroups } from './treemap.helpers';
import type { Rect, TreemapGroup, TreemapPoint } from './treemap.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows parts of a whole as nested rectangles, with area in proportion to value. `data` is a list of
 * groups, [{ label, children: [{ label, value }] }], or a flat list of [{ label, value }]. Each group has one color and
 * a legend entry. More than 8 groups are combined: the 7 largest stay and the rest become "Other".
 *
 * @fires cf-point-focus - When a tile becomes the active reading, by pointer or keyboard. detail: { index, label, group, value, share }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The groups, each with its total.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-treemap',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'treemap.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'treemap.host.css',
  ],
  shadow: true,
})
export class CfTreemap extends CfChart {
  @Element() host!: HTMLElement;

  /** The name of the item column in the table of the data. Without it, the text `item` of the language of the page: "Item" in English. */
  @Prop() itemLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a tile becomes the active reading, by pointer or keyboard. detail: { index, label, group, value, share }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    group: string | undefined;
    value: number;
    share: number;
  }>;

  protected override kind: TextKey = 'treemap';

  override get height(): number {
    return HEIGHTS[this.size] ?? HEIGHTS.md;
  }

  private get groups(): TreemapGroup[] {
    return treemapGroups(this.data ?? [], textOf(this.host, 'other'));
  }
  private get total(): number {
    return this.groups.reduce((sum, g) => sum + g.total, 0);
  }

  // Every tile in reading order: group by group, largest first.
  protected override get points(): TreemapPoint[] {
    const total = this.total;
    return this.groups.flatMap((g) =>
      g.leaves.map((l) => ({
        label: g.flat ? l.label : `${l.label}, ${g.label}`,
        name: l.label,
        group: g.label,
        slot: g.slot,
        value: l.value,
        share: total ? (l.value / total) * 100 : 0,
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

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (p) {
        this.cfPointFocus.emit({ index: this.active, label: p.name, group: p.group, value: p.value, share: p.share });
      }
    }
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
    const roomFor = (n: number): number => n * LINE + 2 * PAD - 4;
    const amount = formatValue(p.value, { ...this.fmt, compact: true });
    const showName = lines !== null && r.h >= roomFor(lines.length);
    const showAmount = lines !== null && showName && r.h >= roomFor(lines.length + 1) && amount.length <= chars;
    return (
      <Fragment>
        <rect
          class={`cf-treemap__tile cf-treemap__tile--${p.slot === 'other' ? 'other' : `s${p.slot}`} ${active ? 'cf-treemap__tile--active' : ''}`}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          rx="2"
          onPointerEnter={() => {
            this.active = i;
          }}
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
