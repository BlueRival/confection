// Implements components/pie-chart/spec.md, spec version 0.1.0. Extends the donut chart: the same parts, legend, reading,
// tooltip, and data table, drawn as whole wedges with no hole and no total.
import { Component, Element, Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, formatValue } from '../../../shared/chart.helpers';
import { CfDonutChartBase } from '../../../shared/donut-chart/donut-chart-base';
import { partsOf, point, spansOf } from '../../../shared/donut-chart/donut-chart.helpers';
import type { DonutPart, Span } from '../../../shared/donut-chart/donut-chart.types';
import { FONT, LABEL_AT, MAX_PARTS, fullWedge, wedge } from './pie-chart.helpers';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';

/**
 * A chart that shows parts of a whole as wedges of a circle, with the share printed on each wedge that has room and a
 * legend that lists each part's name, value, and share. It holds at most 5 parts: the smallest fold into "Other".
 * Use `cf-donut-chart` for up to 6 parts with a total at the center, and `cf-horizontal-bar-chart` for more or for
 * comparing similar shares.
 *
 * @fires cf-point-focus - When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.
 * @part figure - The figure that holds the pie, the legend, the summary, and the data table.
 * @part plot - The focusable pie.
 * @part legend - The list of parts with values and shares.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-pie-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../donut-chart/donut-chart.css',
    'pie-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'pie-chart.host.css',
  ],
  shadow: true,
})
export class CfPieChart extends CfDonutChartBase {
  @Element() host!: HTMLElement;

  protected override kind: TextKey = 'pieChart';

  // The parts, largest first. Past 5 parts the rest become one "Other" part, last, in the neutral color.
  protected override get points(): DonutPart[] {
    return partsOf(this.data ?? [], { limit: MAX_PARTS, keep: MAX_PARTS - 1, other: textOf(this.host, 'other') });
  }

  private renderWedge(p: DonutPart, i: number, span: Span, d: number, visible: number): VNode | null {
    if (p.value <= 0) {
      return null;
    }
    const c = d / 2;
    const r = d / 2 - 2;
    const { a0, a1 } = span;
    const active = i === this.active;
    const am = (a0 + a1) / 2;
    if (active) {
      const [ax, ay] = point(c, c, r, am);
      this.anchor = { x: ax, y: ay };
    }
    const text = `${Math.round(p.share)}%`;
    const [lx, ly] = point(c, c, r * LABEL_AT, am);
    const fits = visible > 1 && p.share >= 1 && (a1 - a0) * r * LABEL_AT >= text.length * FONT * GLYPH * 1.05 + 16;
    const slot = p.other ? 'other' : `s${p.color}`;
    return (
      <Fragment>
        <path
          class={`cf-donut-chart__segment cf-donut-chart__segment--${slot} cf-pie-chart__slice ${active ? 'cf-donut-chart__segment--active' : ''}`}
          d={visible === 1 ? fullWedge(c, c, r) : wedge(c, c, r, a0, a1)}
          onPointerEnter={() => {
            this.active = i;
          }}
        ></path>
        {fits ? (
          <text class={`cf-pie-chart__label cf-pie-chart__label--${slot}`} x={lx} y={ly} dy="0.32em" text-anchor="middle" pointer-events="none">
            {text}
          </text>
        ) : null}
      </Fragment>
    );
  }

  protected override renderRing(d: number): VNode {
    const pts = this.points;
    const spans = spansOf(
      pts.map((p) => p.value),
      this.total,
    );
    const visible = pts.filter((p) => p.value > 0).length;
    return <Fragment>{pts.map((p, i) => this.renderWedge(p, i, spans[i] ?? { a0: 0, a1: 0 }, d, visible))}</Fragment>;
  }

  protected override fmtTotal(): string {
    return formatValue(this.total, { ...this.fmt, compact: this.total >= 10000 });
  }
}
