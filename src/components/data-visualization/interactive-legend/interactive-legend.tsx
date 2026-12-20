// Implements components/interactive-legend/spec.md, spec version 0.1.0.
import { Component, Element, Event, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import type { LegendItem, SeriesToggleDetail } from './interactive-legend.types';
import { textOf } from '../../../shared/language/language';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { items: [] as LegendItem[], hidden: [] as string[] };

/**
 * A legend whose items switch series on and off. Each item is a toggle button with aria-pressed. A series keeps its
 * color slot while it is hidden and when the series around it change.
 *
 * `items` is [{ key, label, slot, shape, value }]. `slot` (1 to 8) is the categorical color, and defaults to the item's
 * position. `shape` is square (default), dot, line, triangle, diamond, and `tone="neutral"` draws the neutral color.
 * `hidden` is the list of hidden keys.
 *
 * @fires cf-series-toggle - When an item is switched or Show all is chosen. detail: { key, visible, hidden }.
 * @part legend - The group that holds the items.
 * @part item - One toggle button.
 * @part swatch - The color and shape of the series.
 * @part reset - The Show all button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-interactive-legend',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'interactive-legend.css', 'interactive-legend.host.css'],
  shadow: true,
})
export class CfInteractiveLegend {
  @Element() host!: HTMLElement;

  /** The entries to show, as a list. */
  @Prop({ mutable: true }) items: LegendItem[] = [];
  /** The keys of the series that are switched off. */
  @Prop({ mutable: true }) hidden: string[] = [];
  /** The accessible name of the legend. Without it, the text `series` of the language of the page: "Series" in English. */
  @Prop() label?: string;
  /** The fewest series that must stay on. */
  @Prop() minVisible = 1;

  // The sentence that a screen reader announces after a change.
  @State() note = '';
  /** When an item is switched or Show all is chosen. detail: { key, visible, hidden }. */
  @Event({ eventName: 'cf-series-toggle', bubbles: true, composed: true, cancelable: false }) cfSeriesToggle!: EventEmitter<SeriesToggleDetail>;

  componentWillRender(): void {
    applyDefaults<CfInteractiveLegend>(this, DEFAULTS);
  }

  private get visibleCount(): number {
    return this.items.filter((i) => !this.hidden.includes(i.key)).length;
  }

  private toggle(item: LegendItem): void {
    const isHidden = this.hidden.includes(item.key);
    // The last visible series stays on, so the chart is never empty.
    if (!isHidden && this.visibleCount <= this.minVisible) {
      this.note = textOf(this.host, 'seriesStaysOn', { label: item.label, count: this.minVisible });
      return;
    }
    this.hidden = isHidden ? this.hidden.filter((k) => k !== item.key) : [...this.hidden, item.key];
    this.note = textOf(this.host, isHidden ? 'seriesShown' : 'seriesHidden', {
      label: item.label,
      visible: this.visibleCount,
      total: this.items.length,
    });
    this.emit(item.key, isHidden);
  }

  private readonly showAll = (): void => {
    this.hidden = [];
    this.note = textOf(this.host, 'allSeriesShowing', { count: this.items.length });
    this.emit(null, true);
  };

  private emit(key: string | null, visible: boolean): void {
    const detail: SeriesToggleDetail = { key, visible, hidden: [...this.hidden] };
    this.cfSeriesToggle.emit(detail);
  }

  private renderItem(item: LegendItem, i: number, atMinimum: boolean): VNode {
    const off = this.hidden.includes(item.key);
    const slot = Math.min(8, Math.max(1, item.slot ?? i + 1));
    const shape = item.shape && item.shape !== 'square' ? ` cf-interactive-legend__swatch--${item.shape}` : '';
    const color = item.tone === 'neutral' ? 'neutral' : slot;
    return (
      <div class="cf-interactive-legend__item">
        <button
          type="button"
          class="cf-interactive-legend__button"
          part="item"
          aria-pressed={off ? 'false' : 'true'}
          aria-disabled={!off && atMinimum ? 'true' : undefined}
          onClick={() => this.toggle(item)}
        >
          <span class={`cf-interactive-legend__swatch cf-interactive-legend__swatch--${color}${shape}`} part="swatch" aria-hidden="true"></span>
          <span class="cf-interactive-legend__label">{item.label}</span>
          {item.value ? <span class="cf-interactive-legend__value">{item.value}</span> : null}
          {off ? <Icon name="eye-off" class="cf-interactive-legend__state" /> : null}
        </button>
      </div>
    );
  }

  render() {
    const atMinimum = this.visibleCount <= this.minVisible;
    return [
      <div class="cf-interactive-legend" part="legend" role="group" aria-label={this.label ?? textOf(this.host, 'series')}>
        {this.items.map((item, i) => this.renderItem(item, i, atMinimum))}
        {this.hidden.length ? (
          <button type="button" class="cf-interactive-legend__reset" part="reset" onClick={this.showAll}>
            {textOf(this.host, 'showAll')}
          </button>
        ) : null}
      </div>,
      <p class="cf-visually-hidden-text" role="status" aria-live="polite">
        {this.note}
      </p>,
    ];
  }
}
