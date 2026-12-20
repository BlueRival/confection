import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

/**
 * One card of a dashboard. It holds a title, a line that says how fresh the data is and where it comes from, the one
 * message of the card (the conclusion to take from it), the body, and an optional link to the full report. The body is
 * the content between the tags: a table, bars, stat blocks, or a chart. The `span` says how many of the 12 columns the
 * card takes from the default range up.
 *
 * @slot - The body of the card.
 * @part base - The card surface.
 * @part header - The region of the title and the freshness line.
 * @part title - The heading of the card.
 * @part freshness - The line that says when the data was updated and where it comes from.
 * @part message - The one message of the card.
 * @part body - The region of the body.
 * @part footer - The region of the link.
 * @part link - The link to the report.
 */
@Component({
  tag: 'cf-dashboard-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../cards/card/card.css',
    '../../cards/summary-card/summary-card.css',
    'dashboard.css',
    'dashboard-card.host.css',
  ],
  shadow: true,
})
export class CfDashboardCard {
  @Element() host!: HTMLElement;

  /** How many of the 12 columns of the page the card spans: 4, 6, 8, or 12. */
  @Prop({ reflect: true }) span: '4' | '6' | '8' | '12' = '12';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 2;
  /** A line under the title that says when the data was updated and where it comes from. */
  @Prop() freshness = '';
  /** The conclusion of the card in 1 sentence, with a figure. */
  @Prop() message = '';
  /** How many columns of figures the card holds: 1 or 2. */
  @Prop({ reflect: true }) columns = 1;
  /** The text of the link to the full report. Without it no link is shown. */
  @Prop() linkLabel = '';
  /** The address of the link to the full report. */
  @Prop() linkHref = '#';

  private renderFooter(): VNode | null {
    if (!this.linkLabel) {
      return null;
    }
    return (
      <div part="footer" class="cf-dashboard__card-footer">
        <a part="link" class="cf-summary-card__link" href={this.linkHref}>
          {this.linkLabel}
          <span class="cf-visually-hidden-text"> {textOf(this.host, 'forItem', { name: this.heading })}</span>
          <Icon name="arrow-right" class="cf-summary-card__icon" />
        </a>
      </div>
    );
  }

  render(): VNode {
    const Title = headingTag(this.headingLevel, 2);
    return (
      <article part="base" class="cf-card cf-dashboard__card" aria-labelledby="title">
        <div class="cf-dashboard__content">
          <header part="header" class="cf-dashboard__card-header">
            <Title part="title" class="cf-card__title" id="title">
              {this.heading}
            </Title>
            {this.freshness ? (
              <p part="freshness" class="cf-card__meta">
                {this.freshness}
              </p>
            ) : null}
          </header>
          {this.message ? (
            <p part="message" class="cf-dashboard__message">
              {this.message}
            </p>
          ) : null}
          <div part="body" class="cf-dashboard__body" data-columns={this.columns > 1 ? String(this.columns) : undefined}>
            <slot></slot>
          </div>
          {this.renderFooter()}
        </div>
      </article>
    );
  }
}
