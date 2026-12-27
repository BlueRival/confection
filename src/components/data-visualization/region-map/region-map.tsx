import { Component, Element, Event, Fragment, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint } from '../../../shared/chart.helpers';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';
import { classLegend, classesOf, stepOf } from '../../../shared/value-classes';
import type { ValueClasses } from '../../../shared/value-classes';
import { drawMap } from './region-map.drawing';
import type { DrawnCity, DrawnMap, DrawnRegion, MapFile, OpenedRegion } from './region-map.types';

// The greatest height of a map for each size. A map that is wide and low takes less.
const TALLEST = { sm: 280, md: 440, lg: 640 } as const;
const NOTHING: DrawnMap = { height: 0, frames: [], regions: [], cities: [] };

/**
 * A map with true outlines, colored by value: the world by country, a country by state or province, with its largest cities. A click on a region opens the
 * map of that region, and a button leads back. The page loads the maps and gives them to the component in `maps`. Map files for every country are at
 * https://github.com/BlueRival/confection-geography: copy those you need into your own project.
 *
 * @fires cf-point-focus - When a region becomes the active reading, by pointer or keyboard. detail: { index, id, name, value }.
 * @fires cf-region-open - When a person chooses a region, by a click or the Enter key. detail: { id, name }.
 * @part figure - The figure that holds everything.
 * @part legend - The color classes and their ranges.
 * @part back - The button that leads back to the map before this one.
 * @part plot - The focusable map area.
 * @part region - The outline of a region.
 * @part city - The mark of a city.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-region-map',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../../navigation/back-link/back-link.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../choropleth-map/choropleth-map.css',
    'region-map.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'region-map.host.css',
  ],
  shadow: true,
})
export class CfRegionMap extends CfChart {
  @Element() host!: HTMLElement;

  /** The maps by id: `world`, and the code of each country, such as `US`. Each one is the content of a map file. */
  @Prop() maps: Readonly<Record<string, MapFile>> = {};
  /** The id of the map that shows. */
  @Prop({ mutable: true, reflect: true }) place = 'world';
  /** How many of the largest cities get a mark and a name. */
  @Prop() cities = 0;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a region becomes the active reading, by pointer or keyboard. detail: { index, id, name, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    id: string;
    name: string;
    value: number | null;
  }>;
  /** When a person chooses a region, by a click or the Enter key. An application can load the map of that region then. detail: { id, name }. */
  @Event({ eventName: 'cf-region-open', bubbles: true, composed: true, cancelable: false }) cfRegionOpen!: EventEmitter<OpenedRegion>;

  // The maps that lead to this one, the first one first.
  @State() trail: readonly string[] = [];

  protected override kind: TextKey = 'regionMap';
  private drawn: { of: readonly [MapFile | undefined, ...number[]]; map: DrawnMap } = { of: [undefined], map: NOTHING };
  private movesFocus = false;

  @Watch('place')
  onPlace(now: string, before: string): void {
    this.active = -1;
    const at = this.trail.indexOf(now);
    this.trail = at < 0 ? [...this.trail, before] : this.trail.slice(0, at);
  }

  private get tallest(): number {
    return TALLEST[this.size] ?? TALLEST.md;
  }
  // The drawing changes with the map and the width, and not with the active region, so a move of the pointer does not project the map again.
  private get drawing(): DrawnMap {
    const map = this.maps?.[this.place];
    const of: typeof this.drawn.of = [map, this.width, this.tallest, this.cities];
    if (of.some((one, i) => one !== this.drawn.of[i])) {
      this.drawn = { of, map: map ? drawMap(map, { width: this.width, tallest: this.tallest, cities: this.cities }) : NOTHING };
    }
    return this.drawn.map;
  }
  override get height(): number {
    return this.width ? this.drawing.height : this.tallest;
  }

  private get values(): ReadonlyMap<string, number> {
    return new Map((this.data ?? []).flatMap(({ id, value }) => (typeof id === 'string' && typeof value === 'number' ? [[id, value] as const] : [])));
  }
  private get classes(): ValueClasses {
    const { values } = this;
    return classesOf(this.drawing.regions.flatMap(({ id }) => values.get(id) ?? []));
  }
  protected override get points(): ChartPoint[] {
    const { values } = this;
    return this.drawing.regions.map(({ id, name }) => ({ label: name, value: values.get(id) ?? null }));
  }
  protected override get readUnit(): TextKey {
    return 'unitRegion';
  }
  protected override get tableColumns(): string[] {
    return [textOf(this.host, 'region'), this.valueLabel ?? textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map(({ label, value }) => [label, formatValue(value, this.fmt)]);
  }

  protected override handleKey(event: KeyboardEvent): void {
    const region = this.drawing.regions[this.active];
    if (event.key === 'Enter' && region) {
      event.preventDefault();
      this.open(region);
      return;
    }
    super.handleKey(event);
  }

  private open({ id, name }: DrawnRegion): void {
    if (this.maps?.[id]) {
      this.place = id;
    }
    this.cfRegionOpen.emit({ id, name });
  }

  // The button is gone after the way back to the first map, so the focus moves to the map.
  private readonly goBack = (): void => {
    this.movesFocus = true;
    this.place = this.trail.at(-1) ?? this.place;
  };

  override componentDidRender(): void {
    super.componentDidRender();
    const region = this.activeChanged() ? this.drawing.regions[this.active] : undefined;
    if (region) {
      this.cfPointFocus.emit({ index: this.active, id: region.id, name: region.name, value: this.values.get(region.id) ?? null });
    }
    if (this.movesFocus) {
      this.movesFocus = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="plot"]')?.focus();
    }
  }

  protected override renderLegend(): VNode | null {
    return classLegend(
      this.host,
      this.classes,
      this.fmt,
      this.points.some(({ value }) => value === null),
    );
  }

  private renderWay(): VNode | null {
    const before = this.maps?.[this.trail.at(-1) ?? ''];
    const name = this.maps?.[this.place]?.name ?? '';
    return (
      <div class="cf-region-map__way">
        {before ? (
          <button class="cf-back-link cf-region-map__back" part="back" type="button" onClick={this.goBack}>
            <span class="cf-back-link__text">{textOf(this.host, 'backTo', { page: before.name })}</span>
          </button>
        ) : null}
        <p class="cf-region-map__name" role="status">
          {name}
        </p>
        {this.drawing.regions.some(({ id }) => this.maps?.[id]) ? <p class="cf-region-map__hint">{textOf(this.host, 'chooseRegion')}</p> : null}
      </div>
    );
  }

  protected override renderBody(): VNode[] {
    const names = this.drawing.cities.map(({ name }) => name).join(', ');
    const cities = names ? <p class="cf-visually-hidden-text">{textOf(this.host, 'largestCities', { names })}</p> : null;
    return [this.renderWay(), ...super.renderBody(), cities].filter((node): node is VNode => node !== null);
  }

  protected override renderPlot(): VNode {
    const { frames, regions, cities } = this.drawing;
    const [{ values }, classes] = [this, this.classes];
    const active = regions[this.active];
    if (active) {
      const [x, y] = active.middle;
      this.anchor = { x, y };
    }
    return (
      <Fragment>
        {frames.map((frame) => (
          <rect class="cf-region-map__frame" {...frame}></rect>
        ))}
        {regions.map((region, i) => this.renderRegion(region, i, stepOf(values.get(region.id), classes)))}
        {active ? <path class="cf-choropleth-map__outline" d={active.path} fill-rule="evenodd"></path> : null}
        <g pointer-events="none">{cities.map((city) => this.renderCity(city))}</g>
      </Fragment>
    );
  }

  private renderRegion(region: DrawnRegion, i: number, step: number | null): VNode {
    const color = step === null ? 'cf-choropleth-map__tile--empty' : `cf-choropleth-map__tile--b${step}`;
    return (
      <path
        key={region.id}
        class={{
          'cf-choropleth-map__tile': true,
          [color]: true,
          'cf-region-map__region': true,
          'cf-region-map__region--opens': Boolean(this.maps?.[region.id]),
        }}
        part="region"
        d={region.path}
        fill-rule="evenodd"
        onPointerEnter={() => {
          this.active = i;
        }}
        onClick={() => this.open(region)}
      ></path>
    );
  }

  private renderCity({ id, name, x, y, label }: DrawnCity): VNode {
    return (
      <g key={id} part="city">
        <circle class="cf-region-map__city" cx={x} cy={y} r="3.5"></circle>
        {label ? (
          <text class="cf-region-map__city-name" x={label.x} y={label.y} text-anchor={label.anchor}>
            {name}
          </text>
        ) : null}
      </g>
    );
  }
}
