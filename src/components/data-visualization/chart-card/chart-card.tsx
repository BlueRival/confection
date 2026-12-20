// Implements components/chart-card/spec.md, spec version 0.1.0. Renders the css-elements card and chart card classes
// inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { textOf } from '../../../shared/language/language';

/**
 * A card that holds one chart, with its title, a one-sentence takeaway, a legend, the date of the data, and actions.
 *
 * @slot - The chart.
 * @slot legend - A legend for a chart that does not draw its own.
 * @slot actions - A `cf-dropdown-menu` of actions, such as Download CSV and View full screen.
 * @part card - The card.
 * @part header - The eyebrow, title, and actions.
 * @part title - The title.
 * @part takeaway - The one-sentence takeaway.
 * @part chart - The region that holds the chart.
 * @part freshness - The line that states when the data was updated.
 */
@Component({
  tag: 'cf-chart-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../cards/card/card.css',
    'chart-card.css',
    'chart-card.host.css',
  ],
  shadow: true,
})
export class CfChartCard {
  @Element() host!: HTMLElement;

  /** A short line above the title. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6. */
  @Prop() level = 3;
  /** The one-sentence takeaway of the chart. */
  @Prop() takeaway = '';
  /** The date of the data, written after "Data as of". */
  @Prop() asOf = '';
  /** The source of the data. It is shown only when the date is set. */
  @Prop() source = '';

  private renderFreshness() {
    if (!this.asOf) {
      return null;
    }
    return (
      <p class="cf-card__footer cf-chart-card__freshness" part="freshness">
        {textOf(this.host, 'dataAsOf', { time: this.asOf })}
        {this.source ? [' ', textOf(this.host, 'sourceIs', { source: this.source })] : null}
      </p>
    );
  }

  render() {
    const level = Math.min(6, Math.max(1, this.level));
    return (
      <article class="cf-card cf-chart-card" part="card" aria-labelledby="title">
        <div class="cf-card__content">
          <header class="cf-card__header cf-chart-card__header" part="header">
            <div class="cf-chart-card__heading">
              {this.eyebrow ? <p class="cf-card__eyebrow">{this.eyebrow}</p> : null}
              <div class="cf-card__title" id="title" part="title" role="heading" aria-level={level}>
                {this.heading}
              </div>
            </div>
            <div class="cf-chart-card__actions">
              <slot name="actions"></slot>
            </div>
          </header>
          {this.takeaway ? (
            <p class="cf-chart-card__takeaway" part="takeaway">
              {this.takeaway}
            </p>
          ) : null}
          <div class="cf-chart-card__legend">
            <slot name="legend"></slot>
          </div>
          <div class="cf-card__body cf-chart-card__chart" part="chart">
            <slot></slot>
          </div>
          {this.renderFreshness()}
        </div>
      </article>
    );
  }
}
