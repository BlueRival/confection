// Implements components/contact-card/spec.md, spec version 0.2.0. Renders the css-elements contact card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { marked } from '../../../shared/text-kinds';
import type { CardVariant } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * A contact card shows how to reach a team or a role: an email address, a phone number, and the hours when someone
 * answers. All content is set with attributes.
 *
 * @part base - The card surface.
 * @part identity - The row that holds the role mark and the header.
 * @part avatar - The circle with the person icon.
 * @part header - The region that holds the eyebrow and the heading.
 * @part eyebrow - The line above the heading, usually the organization.
 * @part title - The heading element that holds the team or role name.
 * @part methods - The list of ways to reach the contact.
 * @part method - One way to reach the contact, with an icon and a link.
 * @part icon - The mail, phone, or person icon.
 * @part link - A `mailto:` or `tel:` link.
 * @part footer - The region that holds the hours.
 * @part hours - When the contact answers.
 */
@Component({
  tag: 'cf-contact-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../card/card.css',
    'contact-card.css',
    'contact-card.host.css',
  ],
  shadow: true,
})
export class CfContactCard {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** The line above the heading, usually the organization. */
  @Prop() eyebrow = '';
  /** The team or role name. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** Shows a circle with the person icon before the name. */
  @Prop({ reflect: true }) avatar = false;
  /** The email address of the contact. */
  @Prop() email = '';
  /** The phone number of the contact. */
  @Prop() phone = '';
  /** When the contact answers. */
  @Prop() hours = '';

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

  private renderEmail(): VNode | null {
    if (!this.email) {
      return null;
    }
    return (
      <li part="method" class="cf-contact-card__method">
        <Icon name="mail" class="cf-contact-card__icon" />
        <span>
          <span class="cf-visually-hidden-text">{textOf(this.host, 'emailPrefix')}</span>
          <a part="link" class="cf-contact-card__link" href={`mailto:${this.email}`}>
            {marked(this.email)}
          </a>
        </span>
      </li>
    );
  }

  private renderPhone(): VNode | null {
    if (!this.phone) {
      return null;
    }
    return (
      <li part="method" class="cf-contact-card__method">
        <Icon name="phone" class="cf-contact-card__icon" />
        <span>
          <span class="cf-visually-hidden-text">{textOf(this.host, 'phonePrefix')}</span>
          <a part="link" class="cf-contact-card__link" href={`tel:${this.phone.replace(/[^0-9+]/g, '')}`}>
            {this.phone}
          </a>
        </span>
      </li>
    );
  }

  render() {
    const classes = { 'cf-card': true, 'cf-contact-card': true, [`cf-card--${this.variant}`]: this.variant !== 'outlined' };
    return (
      <article part="base" class={classes}>
        <div class="cf-card__content">
          <div part="identity" class="cf-contact-card__identity">
            {this.avatar ? (
              <span part="avatar" class="cf-contact-card__avatar">
                <Icon name="person" class="cf-contact-card__avatar-icon" />
              </span>
            ) : null}
            {this.renderHeader()}
          </div>
          {this.email || this.phone ? (
            <ul part="methods" class="cf-contact-card__methods">
              {this.renderEmail()}
              {this.renderPhone()}
            </ul>
          ) : null}
          {this.hours ? (
            <footer part="footer" class="cf-card__footer">
              <p part="hours" class="cf-contact-card__hours">
                {marked(this.hours)}
              </p>
            </footer>
          ) : null}
        </div>
      </article>
    );
  }
}
