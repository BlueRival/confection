// Implements components/chart-empty-state/spec.md, spec version 0.1.0.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { Size } from '../../../shared/setting-types';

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
  tag: 'bx-chart-empty-state',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css',
    '../../feedback/empty-state/empty-state.css', 'chart-empty-state.css', 'chart-empty-state.host.css',
  ],
  shadow: true,
})
export class BxChartEmptyState {
  @Element() host!: HTMLElement;

  /** The sentence that states the fact, shown as the heading. */
  @Prop() heading = 'No data for this period';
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
      <section class={`bx-empty-state bx-empty-state--bordered bx-chart-empty-state bx-chart-empty-state--${this.size}`} part="empty" aria-labelledby="title">
        <span class="bx-empty-state__art bx-chart-empty-state__art" part="art" aria-hidden="true">
          <Icon name={this.icon} class="bx-empty-state__icon bx-chart-empty-state__icon" />
        </span>
        <div class="bx-empty-state__title bx-chart-empty-state__title" id="title" part="title" role="heading" aria-level={this.level}>{this.heading}</div>
        {this.text ? <p class="bx-empty-state__text" part="text">{this.text}</p> : null}
        <div class="bx-empty-state__actions bx-chart-empty-state__actions" part="actions"><slot name="actions"></slot></div>
      </section>
    );
  }
}
