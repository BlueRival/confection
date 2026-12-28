// Arranges what belongs around a chart. It draws no frame, so it fits in a card, a slide, a report or a page.
import { Component, Element, Prop, h } from '@stencil/core';
import { textOf } from '../../../shared/language/language';

/**
 * The arrangement around one chart: its title, a one-sentence takeaway, a legend, the date of the data, and actions. It has no frame of its
 * own. Put it in a `cf-card`, on a slide, in a report, or on the page.
 *
 * @slot - The chart.
 * @slot legend - A legend for a chart that does not draw its own.
 * @slot actions - A `cf-dropdown-menu` of actions, such as Download CSV and View full screen.
 * @part base - The whole arrangement.
 * @part header - The eyebrow, title, and actions.
 * @part title - The title.
 * @part takeaway - The one-sentence takeaway.
 * @part chart - The region that holds the chart.
 * @part freshness - The line that states when the data was updated.
 */
@Component({
  tag: 'cf-chart-layout',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'chart-layout.css', 'chart-layout.host.css'],
  shadow: true,
})
export class CfChartLayout {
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
      <p class="cf-chart-layout__freshness" part="freshness">
        {textOf(this.host, 'dataAsOf', { time: this.asOf })}
        {this.source ? [' ', textOf(this.host, 'sourceIs', { source: this.source })] : null}
      </p>
    );
  }

  render() {
    const level = Math.min(6, Math.max(1, this.level));
    return (
      <div class="cf-chart-layout" part="base" role="group" aria-labelledby="title">
        <header class="cf-chart-layout__header" part="header">
          <div class="cf-chart-layout__heading">
            {this.eyebrow ? <p class="cf-chart-layout__eyebrow">{this.eyebrow}</p> : null}
            <div class="cf-chart-layout__title" id="title" part="title" role="heading" aria-level={level}>
              {this.heading}
            </div>
          </div>
          <div class="cf-chart-layout__actions">
            <slot name="actions"></slot>
          </div>
        </header>
        {this.takeaway ? (
          <p class="cf-chart-layout__takeaway" part="takeaway">
            {this.takeaway}
          </p>
        ) : null}
        <div class="cf-chart-layout__legend">
          <slot name="legend"></slot>
        </div>
        <div class="cf-chart-layout__chart" part="chart">
          <slot></slot>
        </div>
        {this.renderFreshness()}
      </div>
    );
  }
}
