import { Component, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';

/**
 * One chart of a chart page. It holds one `cf-chart-card`. With `wide`, the chart spans every column from the wide range up.
 *
 * @slot - The chart card.
 */
@Component({
  tag: 'cf-chart-page-item',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'chart-page-item.host.css'],
  shadow: true,
})
export class CfChartPageItem {
  /** Lets the chart span every column of the page from the wide range up. */
  @Prop({ reflect: true }) wide = false;

  render(): VNode {
    return <slot></slot>;
  }
}
