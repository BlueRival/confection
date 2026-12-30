// Implements components/echart/spec.md, spec version 0.1.0. Renders the css-elements echart, table, and chart data
// table classes inside its shadow root, and draws the chart with Apache ECharts.
import { Component, Element, Prop, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { init, use } from 'echarts/core';
import type { EChartsType } from 'echarts/core';
import { LineChart, BarChart, SankeyChart, HeatmapChart, GraphChart } from 'echarts/charts';
import {
  GridComponent,
  TooltipComponent,
  DataZoomComponent,
  VisualMapComponent,
  LegendComponent,
  AriaComponent,
  CalendarComponent,
  TitleComponent,
} from 'echarts/components';
import { LegacyGridContainLabel, LabelLayout } from 'echarts/features';
import { SVGRenderer } from 'echarts/renderers';
import { isNumberCell } from '../../../shared/chart.helpers';
import { numberFormat } from '../../../shared/language/numbers';
import { fontsOnTheirWay, inTime, withoutFonts } from './echart.fonts';
import type { FontsLoading } from './echart.fonts';
import { isRecord, list, rec } from './echart.helpers';
import { buildOption, legendRoom, withZoom } from './echart.option';
import { buildTheme, paletteOf, readTokens } from './echart.theme';
import type { EchartTable, OptionObject } from './echart.types';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';
import { readerOf, textOf } from '../../../shared/language/language';
import { CfInteractive } from '../../../shared/interactive';

use([
  LineChart,
  BarChart,
  SankeyChart,
  HeatmapChart,
  GraphChart,
  GridComponent,
  TooltipComponent,
  DataZoomComponent,
  VisualMapComponent,
  LegendComponent,
  AriaComponent,
  CalendarComponent,
  TitleComponent,
  LegacyGridContainLabel,
  LabelLayout,
  SVGRenderer,
]);

const WARNING =
  'cf-echart: color settings in the option were removed. Colors come from the design system. Use the color-start attribute to move where the palette begins.';

/**
 * A chart drawn with Apache ECharts for large zoomable data, flows (Sankey), calendar heatmaps, and graphs. The
 * engineer sets `option`, the ECharts option object, and never sets color or font. Series take the 8 categorical
 * chart colors in their fixed order, starting at `color-start`. Colors, fonts, and sizes come from the design tokens
 * and are applied again, on the same chart, when the page theme changes. A new `option` or `color-start` is drawn on the
 * same chart too. `table` is `{ columns: string[], rows: (string | number)[][] }` and fills the data table under the chart. To change the data, set a new `table`: the data table is built again only when
 * `table` or `heading` is a new value, so a table that is edited in place is not drawn again.
 *
 * @part figure - The frame that holds the title, description, chart, and data table.
 * @part title - The heading.
 * @part description - The description.
 * @part chart - The drawing area.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-echart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../../shared/chart-data-table.css',
    'echart.css',
    'echart.host.css',
  ],
  shadow: true,
})
export class CfEchart extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The chart to draw, as an ECharts option. The element sets the colors and the fonts. */
  @Prop() option: OptionObject | null = null;
  /** The heading of the chart. It names the chart and the data table. */
  @Prop() heading = '';
  /** One sentence that says what the chart shows. It is part of the accessible name. */
  @Prop() description = '';
  /** The categorical color the series start at, from 1 to 8. */
  @Prop() colorStart = 1;
  /** The height of the chart: sm, md, or lg. */
  @Prop({ reflect: true }) height: Size = 'md';
  /** Leaves out the heading. It stays in the accessible name. */
  @Prop() hideHeading = false;
  /** The table of the data under the chart: its columns and its rows. */
  @Prop() table: EchartTable | null = null;

  private warned = false;
  private chart: EChartsType | null = null;
  // The theme that the chart has, as text: a theme is sent to the chart only when it is not this one.
  private themed = '';
  // The height of the legend at the last drawing, so a resize that wraps it differently draws the chart again.
  private legendTop = 0;
  // The zoom ranges to put back after a redraw for a new theme.
  private zoom: OptionObject[] | null = null;
  // The drawing area. Stencil draws the div once and never draws inside it: the chart lives there.
  private box: HTMLDivElement | null = null;
  // True when the option or the color start changed, or nothing was drawn yet: the next drawing of the element draws the chart.
  private redraw = true;
  // The fonts of the chart. While they are `coming` nothing is drawn. When they are `late` the chart is drawn without them, and again when they come.
  private fonts: 'there' | 'coming' | 'late' = 'there';
  // The data table at the last drawing of it, and the values it was built from.
  private tableDrawn: { table: EchartTable | null; heading: string; node: VNode | null } | null = null;
  private resizeObserver?: ResizeObserver;
  private themeObserver?: MutationObserver;
  private scheme?: MediaQueryList;

  private readonly onScheme = (): void => this.retheme();
  private readonly setBox = (element?: HTMLDivElement): void => {
    this.box = element ?? null;
  };

  @Watch('option')
  @Watch('colorStart')
  markRedraw(): void {
    this.redraw = true;
  }

  connectedCallback(): void {
    this.resizeObserver = resizeObserver(() => this.fit());
    this.resizeObserver.observe(this.host);
    this.themeObserver = mutationObserver(() => this.retheme());
    this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    this.scheme = window.matchMedia('(prefers-color-scheme: dark)');
    this.scheme.addEventListener('change', this.onScheme);
  }

  disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    this.themeObserver?.disconnect();
    this.scheme?.removeEventListener('change', this.onScheme);
    this.dispose();
  }

  componentDidRender(): void {
    if (!this.redraw) {
      return;
    }
    this.redraw = false;
    this.draw();
  }

  private dispose(): void {
    this.chart?.dispose();
    this.chart = null;
  }

  // The option whose legend decides the room at the top: the base of a responsive option, or the option itself.
  private baseOption(): OptionObject {
    const option = rec(this.option);
    return isRecord(option.baseOption) ? option.baseOption : option;
  }

  // Draws the chart when the box has a width, and fits it to the box afterward.
  private fit(): void {
    const box = this.box;
    if (!box || !box.clientWidth) {
      return;
    }
    if (!this.chart) {
      this.draw();
      return;
    }
    this.chart.resize();
    if (this.legendTop !== legendRoom(this.baseOption(), readTokens(this.host), box.clientWidth)) {
      this.retheme();
    }
  }

  // The theme changed. The chart is drawn again with the colors of the new theme and keeps its zoom range.
  private retheme(): void {
    if (!this.chart) {
      return;
    }
    this.keepZoom();
    this.draw();
  }

  // Keeps the zoom range that the reader has now, for the next drawing.
  private keepZoom(): void {
    this.zoom = list(this.chart?.getOption().dataZoom).map((z) => ({ start: rec(z).start, end: rec(z).end }));
  }

  // Draws the chart now, or as soon as its fonts are there. With nothing to draw, or no width to draw in, the chart is removed, and the next fit draws it.
  private draw(): void {
    if (!this.option || !this.box?.clientWidth) {
      this.dispose();
      return;
    }
    if (this.fonts === 'coming') {
      return;
    }
    const fonts = this.fonts === 'late' ? null : fontsOnTheirWay(this.option, readTokens(this.host));
    if (fonts) {
      void this.drawWith(fonts, this.option);
    } else {
      this.show();
    }
  }

  // Draws the chart when the fonts that this option needs are there. An option that was set in the meantime may need others, so it is drawn anew.
  private async drawWith(fonts: FontsLoading, option: OptionObject): Promise<void> {
    this.fonts = 'coming';
    if (!(await inTime(fonts))) {
      this.fonts = 'late';
      if (this.host.isConnected) {
        this.show();
      }
      await fonts;
      this.keepZoom();
    }
    this.fonts = 'there';
    if (!this.host.isConnected) {
      return;
    }
    if (this.option === option) {
      this.show();
    } else {
      this.draw();
    }
  }

  // Makes the chart show the option, in the colors of the tokens now. The chart is made once and keeps its instance after that: a new option
  // is given to it in place, so the library animates from the old picture to the new one. `notMerge` replaces the whole option, so nothing
  // of the old one is left (a series, an axis, or a legend that the new option has not). The theme is sent only when it changed (a color start,
  // the page theme).
  private show(): void {
    const box = this.box;
    if (!box || !this.option || !box.clientWidth) {
      this.dispose();
      return;
    }
    const tokens = readTokens(this.host);
    const t = this.fonts === 'late' ? withoutFonts(tokens) : tokens;
    const palette = paletteOf(t, this.colorStart);
    const theme = buildTheme(t, palette);
    const key = JSON.stringify(theme);
    const built = buildOption(this.option, { t, palette, boxWidth: box.clientWidth });
    if (built.removedColors && !this.warned) {
      this.warned = true;
      console.warn(WARNING);
    }
    this.legendTop = built.room;
    const option = withZoom(built.option, this.zoom ?? []);
    this.zoom = null;
    if (!this.chart) {
      this.chart = init(box, theme, { renderer: 'svg' });
    } else if (key !== this.themed) {
      this.chart.setTheme(theme);
    }
    this.themed = key;
    try {
      this.chart.setOption(option, { notMerge: true });
    } catch (error) {
      // An option that fails half way leaves the chart in the middle of its update, where it refuses every later one. The next option gets a new chart.
      this.dispose();
      throw error;
    }
  }

  private accessibleName(): string {
    return [this.heading, this.description].filter(Boolean).join('. ');
  }

  private numericColumns(table: EchartTable): boolean[] {
    const noData = textOf(this.host, 'noData');
    return table.columns.map(
      (_, i) =>
        i > 0 &&
        table.rows.every((row) => {
          const cell = String(row[i] ?? '').trim();
          return cell === '' || isNumberCell(cell, noData);
        }),
    );
  }

  private renderTable(): VNode | null {
    const table = this.table;
    if (!table?.columns?.length) {
      return null;
    }
    const numeric = this.numericColumns(table);
    const end = (i: number): string => (numeric[i] ? 'cf-chart-data-table__number' : '');
    const show = (cell: string | number | undefined): string | number | undefined =>
      typeof cell === 'number' ? numberFormat(readerOf(this.host)).format(cell) : cell;
    return (
      <details class="cf-chart-data-table cf-echart__table" part="table">
        <summary class="cf-chart-data-table__toggle">{textOf(this.host, 'showDataAsTable')}</summary>
        <div class="cf-table__wrapper cf-chart-data-table__scroll cf-echart__scroll">
          <table class="cf-table cf-table--compact cf-chart-data-table__table">
            <caption class="cf-visually-hidden-text">{this.heading}</caption>
            <thead class="cf-table__head">
              <tr class="cf-table__row">
                {table.columns.map((c, i) => (
                  <th scope="col" class={`cf-table__header-cell ${end(i)}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody class="cf-table__body">
              {table.rows.map((row) => (
                <tr class="cf-table__row">
                  {row.map((cell, i) =>
                    i ? (
                      <td class={`cf-table__cell ${end(i)}`}>{show(cell)}</td>
                    ) : (
                      <th scope="row" class={`cf-table__cell cf-table__cell--row-header ${end(i)}`}>
                        {show(cell)}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    );
  }

  // The data table has a row for every row of the data, so it is built again only when what it shows changed (a new table or heading), not for a height or a color start.
  private guardedTable(): VNode | null {
    const drawn = this.tableDrawn;
    if (drawn && drawn.table === this.table && drawn.heading === this.heading) {
      return drawn.node;
    }
    const node = this.renderTable();
    this.tableDrawn = { table: this.table, heading: this.heading, node };
    return node;
  }

  render() {
    const size = ['sm', 'md', 'lg'].includes(this.height) ? this.height : 'md';
    return (
      <figure class="cf-echart" part="figure">
        {this.heading && !this.hideHeading ? (
          <p class="cf-echart__title" part="title">
            {this.heading}
          </p>
        ) : null}
        {this.description ? (
          <p class="cf-echart__description" part="description">
            {this.description}
          </p>
        ) : null}
        <div class={`cf-echart__chart cf-echart__chart--${size}`} part="chart" role="img" aria-label={this.accessibleName()} ref={this.setBox}></div>
        {this.guardedTable()}
      </figure>
    );
  }
}
