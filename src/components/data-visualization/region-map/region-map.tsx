import { Component, Element, Event, Fragment, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint } from '../../../shared/chart.helpers';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';
import { classLegend, classesOf, stepOf } from '../../../shared/value-classes';
import type { ValueClasses } from '../../../shared/value-classes';
import { drawMap } from './region-map.drawing';
import { fileOf, loadMap } from './region-map.folder';
import type { DrawnCity, DrawnMap, DrawnRegion, MapFile, OpenedRegion } from './region-map.types';

// The greatest height of a map for each size. A map that is wide and low takes less.
const TALLEST = { sm: 280, md: 440, lg: 640 } as const;
const NOTHING: DrawnMap = { height: 0, frames: [], regions: [], cities: [] };

/**
 * A map with true outlines, colored by value: the world by country, a country by state or province with its largest cities, or any other place that the page has a map of, such as a state by county. A click on a region opens the
 * map of that region, and a button leads back. Map files of the world and of every country are at https://github.com/BlueRival/confection-geography: copy them
 * into a folder of your own site and name that folder in `folder`. The component loads the map of a country when a person opens it.
 *
 * @part figure - The figure that holds everything.
 * @part legend - The color classes and their ranges.
 * @part back - The button that leads back to the map before this one.
 * @part plot - The focusable map area.
 * @part region - The outline of a region.
 * @part city - The mark of a city.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-region-map',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    'region-map.css',
    '../../../shared/skeleton-shape.css',
    'region-map.host.css',
  ],
  shadow: true,
})
export class CfRegionMap extends CfRowChart {
  @Element() host!: HTMLElement;

  /**
   * The address of the folder with the map files, such as `/maps`: `world.json`, and one file for each country, such as `us.json`. Each file loads when its map
   * first shows, so every country opens and the page loads only what a person looks at.
   */
  @Prop() folder?: string;
  /** Maps that the page loads itself, by id, such as the counties of a state under `US-AZ`. Each one is the content of a map file. A map here goes before the file in `folder`. */
  @Prop() maps: Readonly<Record<string, MapFile>> = {};
  /** The id of the map that shows. */
  @Prop({ mutable: true, reflect: true }) place = 'world';
  /** How many of the largest cities get a mark and a name. */
  @Prop() cities = 0;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a person chooses a region, by a click or the Enter key. An application can load a map that is not in `folder` then. detail: { id, name }. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<OpenedRegion>;

  // The maps that lead to this one, the first one first.
  @State() trail: readonly string[] = [];
  // The maps that came from the folder, and the place whose map is on its way or did not come.
  @State() loaded: Readonly<Record<string, MapFile>> = {};
  @State() next: { id: string; name: string; failed: boolean } | null = null;

  protected override kind: TextKey = 'regionMap';
  private drawn: { of: readonly [MapFile | undefined, ...number[]]; map: DrawnMap } = { of: [undefined], map: NOTHING };
  private movesFocus = false;

  @Watch('place')
  onPlace(now: string, before: string): void {
    this.active = -1;
    const at = this.trail.indexOf(now);
    this.trail = at < 0 ? [...this.trail, before] : this.trail.slice(0, at);
    const region = this.mapOf(before)?.features.find(({ properties }) => properties.id === now);
    void this.bring({ id: now, name: region?.properties.name ?? '' });
  }

  componentDidLoad(): void {
    void this.bring({ id: this.place, name: '' });
  }
  @Watch('folder')
  onFolder(): void {
    this.loaded = {};
    void this.bring({ id: this.place, name: '' });
  }

  private mapOf(id: string): MapFile | undefined {
    return this.maps?.[id] ?? this.loaded[id];
  }
  private opens(id: string): boolean {
    return this.mapOf(id) !== undefined || (this.folder !== undefined && fileOf(id) !== undefined);
  }

  // Gets the map of a place from the folder, when the page gave none. Tells whether the map is there, and still the one that is wanted.
  private async bring({ id, name }: OpenedRegion): Promise<boolean> {
    const [{ folder }, file] = [this, fileOf(id)];
    if (this.mapOf(id) || folder === undefined || file === undefined) {
      this.next = null;
      return this.mapOf(id) !== undefined;
    }
    const wanted = { id, name, failed: false };
    this.next = wanted;
    const map = await loadMap(folder, file);
    if (this.next !== wanted) {
      return false;
    }
    this.next = map ? null : { ...wanted, failed: true };
    this.loaded = map ? { ...this.loaded, [id]: map } : this.loaded;
    return map !== undefined;
  }

  private get tallest(): number {
    return TALLEST[this.size] ?? TALLEST.md;
  }
  // The drawing changes with the map and the width, and not with the active region, so a move of the pointer does not project the map again.
  private get drawing(): DrawnMap {
    const map = this.mapOf(this.place);
    const of: typeof this.drawn.of = [map, this.width, this.tallest, this.cities];
    if (of.some((one, i) => one !== this.drawn.of[i])) {
      this.drawn = { of, map: map ? drawMap(map, { width: this.width, tallest: this.tallest, cities: this.cities }) : NOTHING };
    }
    return this.drawn.map;
  }
  override get height(): number {
    return this.drawing.height || (this.width && !this.next ? 0 : this.tallest);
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
    return this.drawing.regions.map(({ id, name }) => ({ label: name, at: id, value: values.get(id) ?? null }));
  }
  override componentDidRender(): void {
    super.componentDidRender();
    if (this.movesFocus) {
      this.movesFocus = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('[part="plot"]')?.focus();
    }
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

  // The map stays until the next one is there.
  private open({ id, name }: DrawnRegion): void {
    this.cfOpen.emit({ id, name });
    if (this.mapOf(id)) {
      this.place = id;
    } else {
      void this.bring({ id, name }).then((there) => {
        this.place = there ? id : this.place;
      });
    }
  }

  // The button is gone after the way back to the first map, so the focus moves to the map.
  private readonly goBack = (): void => {
    this.movesFocus = true;
    this.place = this.trail.at(-1) ?? this.place;
  };

  protected override renderLegend(): VNode | null {
    return classLegend(
      this.host,
      this.classes,
      this.fmt,
      this.points.some(({ value }) => value === null),
    );
  }

  private renderWay(): VNode | null {
    const before = this.mapOf(this.trail.at(-1) ?? '');
    const { next } = this;
    const name = this.mapOf(this.place)?.name ?? '';
    const news = next && textOf(this.host, next.failed ? 'mapNotLoaded' : 'loadingMap', { name: next.name || (this.label ?? '') });
    return (
      <div class="cf-region-map__way">
        {before ? (
          <button class="cf-region-map__back" part="back" type="button" onClick={this.goBack}>
            {textOf(this.host, 'backTo', { page: before.name })}
          </button>
        ) : null}
        <p class="cf-region-map__name" role="status">
          {name}
        </p>
        <p class="cf-region-map__hint" role="status">
          {news ?? (this.drawing.regions.some(({ id }) => this.opens(id)) ? textOf(this.host, 'chooseRegion') : '')}
        </p>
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
        {active ? <path class="cf-region-map__outline" d={active.path} fill-rule="evenodd"></path> : null}
        <g pointer-events="none">{cities.map((city) => this.renderCity(city))}</g>
      </Fragment>
    );
  }

  private renderRegion(region: DrawnRegion, i: number, step: number | null): VNode {
    const color = step === null ? 'cf-region-map__region--empty' : `cf-region-map__region--b${step}`;
    return (
      <path
        key={region.id}
        class={{
          [color]: true,
          'cf-region-map__region': true,
          'cf-region-map__region--opens': this.opens(region.id),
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
