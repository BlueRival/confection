// Implements components/link-card/spec.md, spec version 0.2.0. Renders the css-elements link card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ICON_JOINER, Icon } from '../../../shared/icon/icon';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';
import { SlotWatcher } from '../../../shared/slots';
import type { CardVariant } from '../../../shared/setting-types';

/**
 * A link card is a card whose whole surface is one link. The heading is the link text, and the address is the `href`
 * attribute. The body is the content between the tags. An `external` card opens a new tab, shows the external-site icon after the link text, and names that in hidden text, as the link does.
 *
 * @slot - The body: 1 to 2 sentences.
 * @part base - The card surface.
 * @part header - The region that holds the eyebrow and the heading.
 * @part eyebrow - The category line above the heading.
 * @part title - The heading element that holds the link.
 * @part link - The link. It covers the whole card.
 * @part body - The body region.
 * @part cue - The text and arrow at the bottom, hidden from assistive technology.
 * @part icon - The arrow icon of the cue, and the external-site icon of an external link.
 */
@Component({
  tag: 'cf-link-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../card/card.css',
    'link-card.css',
    'link-card.host.css',
  ],
  shadow: true,
})
export class CfLinkCard {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** The category line above the heading. */
  @Prop() eyebrow = '';
  /** The heading of the card. It is the text of the link. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The address the link opens. */
  @Prop() href = '';
  /** The address is on another site: the link opens a new tab. */
  @Prop({ reflect: true }) external = false;
  /** The text of the cue at the bottom of the card, before the arrow. Without it no cue is shown. */
  @Prop() cue = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderLink(): VNode {
    return (
      <a
        part="link"
        class="cf-link-card__link"
        href={this.href || undefined}
        target={this.external ? NEW_TAB_TARGET : undefined}
        rel={this.external ? NEW_TAB_REL : undefined}
      >
        {this.heading}
        {this.external
          ? [
              ICON_JOINER,
              <Icon name={NEW_TAB_ICON} class="cf-link-card__new-tab-icon" />,
              <span class="cf-visually-hidden-text">{NEW_TAB_TEXT}</span>,
            ]
          : null}
      </a>
    );
  }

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
            {this.renderLink()}
          </Heading>
        ) : null}
      </header>
    );
  }

  render() {
    const classes = { 'cf-card': true, 'cf-link-card': true, [`cf-card--${this.variant}`]: this.variant !== 'outlined' };
    return (
      <article part="base" class={classes}>
        <div class="cf-card__content">
          {this.renderHeader()}
          {this.slots.has() ? (
            <div part="body" class={{ 'cf-card__body': true, 'cf-card__body--text': this.slots.hasText() }}>
              <slot></slot>
            </div>
          ) : null}
          {this.cue ? (
            <span part="cue" class="cf-link-card__cue" aria-hidden="true">
              {this.cue}
              <Icon name="arrow-right" class="cf-link-card__icon" />
            </span>
          ) : null}
        </div>
      </article>
    );
  }
}
