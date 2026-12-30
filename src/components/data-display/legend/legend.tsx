// Implements components/legend/spec.md, spec version 0.3.0. Renders the css-elements legend inside its shadow root.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { paletteStyle } from '../../../shared/chart-palette';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import type { ChartPalette } from '../../../shared/setting-types';
import { ChildItems } from '../../../shared/slots';
import { entryOf, markOf, sectionsOf } from './legend.marks';
import type { LegendSection } from './legend.marks';
import type { LegendEntry, LegendItem, SeriesToggleDetail } from './legend.types';
import { CfInteractive } from '../../../shared/interactive';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as LegendItem[], hidden: [] as string[] };
const keyOf = (entry: LegendEntry): string => entry.key ?? entry.label;

/**
 * A legend says what the marks of a chart or a diagram mean: a mark and its label. The entries are a property, tags between the tags of
 * the legend, or both. `items` is [{ label, value, color, shape, icon, section, key }]. `color` is a chart color from 1 to 8, a severity level
 * (`severity-critical`, `severity-high`, `severity-medium`, or `severity-low`), or the name of a palette color, for a category that is not
 * a chart series. An entry without a `color` takes the chart color of its position. A `cf-legend-item` tag takes the same
 * settings.
 *
 * A mark is a swatch of a color in a shape, an icon, or the symbol of a diagram: a node, a connector, a group or a step (`symbol`).
 * Entries with the same `section` stand together under that title. With `interactive`, each entry is a button that switches its series
 * off and on: `hidden` holds the keys that are off, and a series keeps its color while it is hidden.
 *
 * @slot - The entries: `cf-legend-item` elements. They come after the entries of `items`.
 * @part frame - What holds the heading and the sections. Drawn with a heading, a frame or a section.
 * @part heading - The heading of the legend.
 * @part section - One section: its title and its list.
 * @part title - The title of a section.
 * @part base - The list, one for each section.
 * @part item - One entry.
 * @part button - The button of an entry that can be pressed.
 * @part swatch - The color and shape of the series.
 * @part symbol - The symbol of a diagram.
 * @part label - The series name.
 * @part value - The value of the series. Drawn with `show-values`.
 * @part reset - The Show all button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-legend',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../diagram/diagram-node/diagram-node.css',
    '../../diagram/diagram-group/diagram-group.css',
    '../../diagram/connector/connector.css',
    'legend.css',
    'legend.entries.css',
    '../../../generated/palette-shadow.css',
    'legend.host.css',
  ],
  shadow: true,
})
export class CfLegend extends CfInteractive {
  @Element() host!: HTMLElement;

  /** How the entries lie: in a row that wraps, one below the other, or in columns of one width. */
  @Prop({ reflect: true }) layout: 'horizontal' | 'vertical' | 'columns' = 'horizontal';
  /** The shape of the swatches: square, line, or dot. An entry with a shape of its own keeps it. */
  @Prop({ reflect: true }) shape: 'square' | 'line' | 'dot' = 'square';
  /** Shows the value of each entry after its label. */
  @Prop({ reflect: true }) showValues = false;
  /** The accessible name of the legend, read by a screen reader. Without it, the heading, or else the text `chartLegend` of the language of the page: "Chart legend" in English. */
  @Prop() label?: string;
  /** A heading above the entries, such as "Legend". */
  @Prop() heading = '';
  /** Draws a frame and a surface around the legend, such as for a legend that lies on a diagram. */
  @Prop({ reflect: true }) framed = false;
  /** Makes each entry a button that switches its series off and on. */
  @Prop({ reflect: true }) interactive = false;
  /** The keys of the entries that are switched off, in a legend that is `interactive`. */
  @Prop({ mutable: true }) hidden: string[] = [];
  /** The fewest entries that must stay on. */
  @Prop() minVisible = 1;
  /** The set of colors of the marks: the one of the chart that the legend explains. Without one, it takes `chart.defaultPalette` of the config. */
  @Prop() palette?: ChartPalette;
  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: LegendItem[] = [];

  // The sentence that a screen reader announces after a change.
  @State() note = '';
  /** When an entry is switched or Show all is chosen. detail: { key, visible, hidden }. */
  @Event({ eventName: 'cf-change', bubbles: true, composed: true, cancelable: false }) cfChange!: EventEmitter<SeriesToggleDetail>;

  private readonly tags = new ChildItems(() => this.host, 'cf-legend-item');

  connectedCallback(): void {
    this.tags.connect();
  }

  disconnectedCallback(): void {
    this.tags.disconnect();
  }

  componentWillRender(): void {
    applyDefaults<CfLegend>(this, DEFAULTS);
  }

  private get entries(): LegendEntry[] {
    return [...this.items, ...this.tags.elements.map((tag) => entryOf(tag))];
  }

  private isOff(entry: LegendEntry): boolean {
    return this.interactive && this.hidden.includes(keyOf(entry));
  }

  private get visibleCount(): number {
    return this.entries.filter((entry) => !this.isOff(entry)).length;
  }

  private toggle(entry: LegendEntry): void {
    const wasOff = this.isOff(entry);
    // The last visible series stays on, so the chart is never empty.
    if (!wasOff && this.visibleCount <= this.minVisible) {
      this.note = textOf(this.host, 'seriesStaysOn', { label: entry.label, count: this.minVisible });
      return;
    }
    this.hidden = wasOff ? this.hidden.filter((key) => key !== keyOf(entry)) : [...this.hidden, keyOf(entry)];
    this.note = textOf(this.host, wasOff ? 'seriesShown' : 'seriesHidden', {
      label: entry.label,
      visible: this.visibleCount,
      total: this.entries.length,
    });
    this.cfChange.emit({ key: keyOf(entry), visible: wasOff, hidden: [...this.hidden] });
  }

  private readonly showAll = (): void => {
    this.hidden = [];
    this.note = textOf(this.host, 'allSeriesShowing', { count: this.entries.length });
    this.cfChange.emit({ key: null, visible: true, hidden: [] });
  };

  // The mark, the label and the value of an entry.
  private renderInner(entry: LegendEntry, index: number): VNode[] {
    const shape = this.shape === 'line' || this.shape === 'dot' ? this.shape : 'square';
    const label = (
      <span part="label" class="cf-legend__label">
        {entry.label}
      </span>
    );
    const value = (
      <span part="value" class="cf-legend__value">
        {entry.value}
      </span>
    );
    return this.showValues && entry.value ? [markOf(entry, index, shape), label, value] : [markOf(entry, index, shape), label];
  }

  private renderButton(entry: LegendEntry, index: number): VNode {
    const off = this.isOff(entry);
    return (
      <button
        type="button"
        class="cf-legend__button"
        part="button"
        aria-pressed={off ? 'false' : 'true'}
        aria-disabled={!off && this.visibleCount <= this.minVisible ? 'true' : undefined}
        onClick={() => this.toggle(entry)}
      >
        {this.renderInner(entry, index)}
        {off ? <Icon name="eye-off" class="cf-legend__state" /> : null}
      </button>
    );
  }

  private renderReset(): VNode {
    return (
      <li class="cf-legend__item">
        <button type="button" class="cf-legend__reset" part="reset" onClick={this.showAll}>
          {textOf(this.host, 'showAll')}
        </button>
      </li>
    );
  }

  // The list of one section. Its name is the title of the section, or else the label, the heading, or the words "Chart legend".
  private renderList(section: LegendSection, place: number, last: boolean): VNode {
    const titled = section.name !== '';
    const byHeading = !titled && !this.label && this.heading !== '';
    const classes = { 'cf-legend': true, [`cf-legend--${this.layout}`]: this.layout === 'vertical' || this.layout === 'columns' };
    return (
      <ul
        part="base"
        class={classes}
        style={paletteStyle(this.palette)}
        role="list"
        aria-labelledby={titled ? `title-${place}` : byHeading ? 'heading' : undefined}
        aria-label={titled || byHeading ? undefined : this.label || textOf(this.host, 'chartLegend')}
      >
        {section.entries.map(({ entry, index }) => (
          <li part="item" class="cf-legend__item">
            {this.interactive ? this.renderButton(entry, index) : this.renderInner(entry, index)}
          </li>
        ))}
        {last && this.interactive && this.hidden.length ? this.renderReset() : null}
      </ul>
    );
  }

  private renderSection(section: LegendSection, place: number, last: boolean): VNode {
    return (
      <div part="section" class="cf-legend__section">
        {section.name && (
          <p part="title" id={`title-${place}`} class="cf-legend__title">
            {section.name}
          </p>
        )}
        {this.renderList(section, place, last)}
      </div>
    );
  }

  private renderBody(): VNode {
    const sections = sectionsOf(this.entries);
    const [only] = sections;
    if (only && sections.length === 1 && only.name === '' && !this.heading && !this.framed) {
      return this.renderList(only, 0, true);
    }
    return (
      <div part="frame" class={{ 'cf-legend__frame': true, 'cf-legend__frame--framed': this.framed }}>
        {this.heading && (
          <p part="heading" id="heading" class="cf-legend__heading">
            {this.heading}
          </p>
        )}
        {sections.map((section, place) => this.renderSection(section, place, place === sections.length - 1))}
      </div>
    );
  }

  render() {
    const status = (
      <p class="cf-visually-hidden-text" role="status" aria-live="polite">
        {this.note}
      </p>
    );
    return this.interactive ? [this.renderBody(), status] : this.renderBody();
  }
}
