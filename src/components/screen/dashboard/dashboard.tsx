// Implements layouts/dashboard/spec.md, spec version 0.2.0. Renders the css-elements dashboard inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A dashboard shows the state of a service in one screen: a page header with its controls, a strip of key figures, and
 * a grid of cards. The title and the eyebrow are attributes. The cards are `cf-dashboard-card` tags between the tags.
 * The controls (such as a period filter) are the content of the `controls` slot, and the key figures are the content of
 * the `metrics` slot, normally a `cf-metric-strip`.
 *
 * @slot - The cards, as `cf-dashboard-card` tags.
 * @slot controls - The controls of the page: a period filter and an export button.
 * @slot metrics - The strip of key figures above the cards.
 * @part base - The dashboard.
 * @part header - The page header.
 * @part controls - The region of the controls.
 * @part metrics - The region of the key figures.
 * @part grid - The grid of cards.
 */
@Component({
  tag: 'cf-dashboard',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'dashboard.css', 'dashboard.host.css'],
  shadow: true,
})
export class CfDashboard {
  @Element() host!: HTMLElement;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render(): VNode {
    return (
      <div part="base" class="cf-dashboard">
        <cf-page-header part="header" eyebrow={this.eyebrow || undefined} heading={this.heading} heading-level={this.headingLevel}>
          {this.slots.has('controls') ? (
            <div slot="actions" part="controls" class="cf-dashboard__controls">
              <slot name="controls"></slot>
            </div>
          ) : null}
        </cf-page-header>
        {this.slots.has('metrics') ? (
          <div part="metrics">
            <slot name="metrics"></slot>
          </div>
        ) : null}
        <div part="grid" class="cf-dashboard__grid">
          <slot></slot>
        </div>
      </div>
    );
  }
}
