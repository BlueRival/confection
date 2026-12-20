// Implements components/summary-card/spec.md, spec version 0.2.0. Renders the css-elements summary card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { CfSkeletonElement, DEFAULT_SKELETON_ROWS, lineShape } from '../../../shared/skeleton';
import type { SummaryRow } from './summary-card.types';
import type { CardVariant } from '../../../shared/setting-types';

/**
 * A summary card shows the key facts about one subject as a short list of labeled values, with an optional link to
 * the full record. The heading, eyebrow, and link text are attributes. The rows are the `rows` property.
 *
 * @part base - The card surface.
 * @part header - The region that holds the eyebrow and the heading.
 * @part eyebrow - The category line above the heading.
 * @part title - The heading element.
 * @part rows - The description list that holds the rows.
 * @part row - One label and one value.
 * @part label - The label of a row.
 * @part value - The value of a row.
 * @part footer - The region that holds the link.
 * @part link - The link to the full record.
 * @part icon - The arrow icon at the end of the link.
 * @part skeleton - The placeholder shapes, drawn while the data loads.
 */
@Component({
  tag: 'cf-summary-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../card/card.css',
    'summary-card.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'summary-card.host.css',
  ],
  shadow: true,
})
export class CfSummaryCard extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** The category line above the heading. */
  @Prop() eyebrow = '';
  /** The heading of the card. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The rows to show, as a list. */
  @Prop() rows: SummaryRow[] = [];
  /** The text of the link to the full record. Without it no link is shown. */
  @Prop() linkText = '';
  /** The address the link opens. */
  @Prop() href = '';
  /** The number of rows that the skeleton draws while it is a skeleton. The default is 5. */
  @Prop() override skeletonRows = DEFAULT_SKELETON_ROWS;

  // The eyebrow and the title, which the page gives the card before its data arrives. The skeleton draws them too.
  private renderHeader(): VNode | null {
    if (!(this.eyebrow || this.heading)) {
      return null;
    }
    const Heading = headingTag(this.headingLevel);
    return (
      <header part="header" class="cf-card__header">
        {this.eyebrow ? (
          <p part="eyebrow" class="cf-card__eyebrow">
            {this.eyebrow}
          </p>
        ) : null}
        {this.heading ? (
          <Heading part="title" class="cf-card__title">
            {this.heading}
          </Heading>
        ) : null}
      </header>
    );
  }

  private cardClasses(): Record<string, boolean> {
    return { 'cf-card': true, 'cf-summary-card': true, [`cf-card--${this.variant}`]: this.variant !== 'outlined' };
  }

  // The skeleton keeps the frame of the loaded card: its surface, its title, the padding and the rule of each row, and the place of the link.
  override renderSkeleton(rows: number): VNode {
    return (
      <article part="skeleton" class={this.cardClasses()} aria-hidden="true" inert>
        <div class="cf-card__content">
          {this.renderHeader()}
          <dl class="cf-summary-card__rows">
            {Array.from({ length: rows }, () => (
              <div class="cf-summary-card__row" data-skeleton-row>
                <dt class="cf-summary-card__label">{lineShape('short')}</dt>
                <dd class="cf-summary-card__value">{lineShape()}</dd>
              </div>
            ))}
          </dl>
          {this.linkText ? (
            <div class="cf-summary-card__footer">
              <div class="cf-summary-card__link-skeleton">{lineShape('short')}</div>
            </div>
          ) : null}
        </div>
      </article>
    );
  }

  private renderRows(rows: readonly SummaryRow[]): VNode | null {
    if (!rows.length) {
      return null;
    }
    return (
      <dl part="rows" class="cf-summary-card__rows">
        {rows.map((row) => (
          <div part="row" class="cf-summary-card__row">
            <dt part="label" class="cf-summary-card__label">
              {row.label}
            </dt>
            <dd part="value" class="cf-summary-card__value">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  private renderLink(): VNode | null {
    if (!this.linkText) {
      return null;
    }
    return (
      <div part="footer" class="cf-summary-card__footer">
        <a part="link" class="cf-summary-card__link" href={this.href || undefined}>
          {this.linkText}
          {this.heading ? <span class="cf-visually-hidden-text"> {textOf(this.host, 'forItem', { name: this.heading })}</span> : null}
          <Icon name="arrow-right" class="cf-summary-card__icon" />
        </a>
      </div>
    );
  }

  override renderLoaded(): VNode {
    const rows = (this.rows ?? []).filter((row) => row && row.value);
    return (
      <article part="base" class={this.cardClasses()}>
        <div class="cf-card__content">
          {this.renderHeader()}
          {this.renderRows(rows)}
          {this.renderLink()}
        </div>
      </article>
    );
  }
}
