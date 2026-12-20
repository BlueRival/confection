// Implements components/chart-empty-state/spec.md, spec version 0.1.0.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * The message a chart shows in its own place when it has no data. It states the fact, says why the chart is empty, and
 * may offer one action.
 *
 * @slot actions - One primary action that fills the chart, and optionally a tertiary link to help.
 * @part empty - The container.
 * @part art - The circle that holds the icon.
 * @part title - The heading.
 * @part text - The explanation.
 * @part actions - The actions row.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-chart-empty-state',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../feedback/empty-state/empty-state.css',
    'chart-empty-state.css',
    'chart-empty-state.host.css',
  ],
  shadow: true,
})
export class CfChartEmptyState {
  @Element() host!: HTMLElement;

  /** The sentence that states the fact, shown as the heading. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English. */
  @Prop() heading?: string;
  /** The explanation of why the chart is empty. */
  @Prop() text = '';
  /** The name of the icon in the circle. */
  @Prop() icon: IconName = 'chart';
  /** The size of the message: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** The level of the heading, from 2 to 6. */
  @Prop() level = 3;

  render() {
    return (
      <section
        class={`cf-empty-state cf-empty-state--bordered cf-chart-empty-state cf-chart-empty-state--${this.size}`}
        part="empty"
        aria-labelledby="title"
      >
        <span class="cf-empty-state__art cf-chart-empty-state__art" part="art" aria-hidden="true">
          <Icon name={this.icon} class="cf-empty-state__icon cf-chart-empty-state__icon" />
        </span>
        <div class="cf-empty-state__title cf-chart-empty-state__title" id="title" part="title" role="heading" aria-level={this.level}>
          {this.heading ?? textOf(this.host, 'noDataForPeriod')}
        </div>
        {this.text ? (
          <p class="cf-empty-state__text" part="text">
            {this.text}
          </p>
        ) : null}
        <div class="cf-empty-state__actions cf-chart-empty-state__actions" part="actions">
          <slot name="actions"></slot>
        </div>
      </section>
    );
  }
}
