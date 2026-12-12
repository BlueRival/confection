// Implements components/legend/spec.md, spec version 0.2.0. Renders the css-elements legend inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { LegendItem } from './legend.types';

const LAST_SLOT = 8;

/**
 * A legend names the series of a chart: a swatch with the color and the shape of the series, and its label. The entries
 * are a property: `items` is [{ label, value, slot, color }]. `slot` is the chart color from 1 to 8, or a severity level
 * (`severity-critical`, `severity-high`, `severity-medium`, or `severity-low`). An entry with no `slot` takes the color of
 * its position. `color` is a palette color name, for a category that is not a chart series.
 *
 * @part base - The list.
 * @part item - One entry.
 * @part swatch - The color and shape of the series.
 * @part label - The series name.
 * @part value - The value of the series. Drawn with `show-values`.
 */
@Component({
  tag: 'bx-legend',
  styleUrls: ['../../../shared/shadow-base.css', 'legend.css', '../../../generated/palette-shadow.css', 'legend.host.css'],
  shadow: true,
})
export class BxLegend {
  @Element() host!: HTMLElement;

  /** The direction of the entries: horizontal or vertical. */
  @Prop({ reflect: true }) layout: 'horizontal' | 'vertical' = 'horizontal';
  /** The shape of the swatches: square, line, or dot. */
  @Prop({ reflect: true }) shape: 'square' | 'line' | 'dot' = 'square';
  /** Shows the value of each entry after its label. */
  @Prop({ reflect: true }) showValues = false;
  /** The accessible name of the legend, read by a screen reader. */
  @Prop() label = 'Chart legend';
  /** The entries to show, as a list. */
  @Prop() items: LegendItem[] = [];

  private renderItem(item: LegendItem, index: number, shape: string) {
    const swatch = { 'bx-legend__swatch': true, [`bx-legend__swatch--${item.slot ?? Math.min(index + 1, LAST_SLOT)}`]: true, [`bx-legend__swatch--${shape}`]: shape !== 'square' };
    return (
      <li part="item" class="bx-legend__item">
        <span part="swatch" class={swatch} aria-hidden="true" data-color={item.color || undefined}></span>
        <span part="label" class="bx-legend__label">{item.label}</span>
        {this.showValues && item.value ? <span part="value" class="bx-legend__value">{item.value}</span> : null}
      </li>
    );
  }

  render() {
    const shape = this.shape === 'line' || this.shape === 'dot' ? this.shape : 'square';
    return (
      <ul part="base" class={{ 'bx-legend': true, 'bx-legend--vertical': this.layout === 'vertical' }} role="list" aria-label={this.label || 'Chart legend'}>
        {(this.items ?? []).map((item, index) => this.renderItem(item, index, shape))}
      </ul>
    );
  }
}
