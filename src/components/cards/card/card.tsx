// Implements components/card/spec.md, spec version 0.2.0. Renders the css-elements card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { CfSkeletonElement, skeletonOf } from '../../../shared/skeleton';
import { SlotWatcher } from '../../../shared/slots';
import type { CardVariant } from '../../../shared/setting-types';

/**
 * A card groups the content about one subject inside a bounded surface. The heading, eyebrow, and meta line are
 * attributes. The body is the content between the tags.
 *
 * With `skeleton`, the heading, eyebrow, and meta line are drawn as shapes and what is placed inside the card is left as it is.
 * With `skeleton="cascade"`, every component inside the card that takes the flag is a skeleton too.
 *
 * @slot - The body: paragraphs, lists, stat blocks, or a table.
 * @slot media - An image or chart at the top, or at the start with `horizontal`.
 * @slot footer - Badges, a source line, or links, set apart from the body by a rule.
 * @part base - The card surface.
 * @part media - The region that holds the media.
 * @part header - The region that holds the eyebrow, the heading, and the meta line.
 * @part eyebrow - The category line above the heading.
 * @part title - The heading element.
 * @part meta - The line of supporting facts under the heading.
 * @part body - The body region.
 * @part footer - The footer region.
 */
@Component({
  tag: 'cf-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'card.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'card.host.css',
  ],
  shadow: true,
})
export class CfCard extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** Puts the media at the start of the card instead of the top. */
  @Prop({ reflect: true }) horizontal = false;
  /** The category line above the heading. */
  @Prop() eyebrow = '';
  /** The heading of the card. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The line of supporting facts under the heading. */
  @Prop() meta = '';

  private readonly slots = new SlotWatcher(() => this.host);

  override connectedCallback(): void {
    super.connectedCallback();
    this.slots.connect();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.slots.disconnect();
  }

  // The card keeps its body in place while it is a skeleton, so a flag that cascades reaches the components inside it.
  override render(): VNode {
    return this.renderLoaded();
  }

  private renderHeader(): VNode | null {
    if (this.skeletonActive) {
      return <header class="cf-card__header">{skeletonOf('lines')}</header>;
    }
    if (!(this.eyebrow || this.heading || this.meta)) {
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
        {this.meta ? (
          <p part="meta" class="cf-card__meta">
            {this.meta}
          </p>
        ) : null}
      </header>
    );
  }

  override renderLoaded(): VNode {
    const classes = {
      'cf-card': true,
      [`cf-card--${this.variant}`]: this.variant !== 'outlined',
      'cf-card--horizontal': this.horizontal,
    };
    return (
      <article part="base" class={classes}>
        {this.slots.has('media') ? (
          <div part="media" class="cf-card__media">
            <slot name="media"></slot>
          </div>
        ) : null}
        <div class="cf-card__content">
          {this.renderHeader()}
          {this.slots.has() ? (
            <div part="body" class={{ 'cf-card__body': true, 'cf-card__body--text': this.slots.hasText() }}>
              <slot></slot>
            </div>
          ) : null}
          {this.slots.has('footer') ? (
            <footer part="footer" class="cf-card__footer">
              <slot name="footer"></slot>
            </footer>
          ) : null}
        </div>
      </article>
    );
  }
}
