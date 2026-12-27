// A card groups the content about one subject. With an address, the whole card is one link.
import { Component, Element, Prop, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { ICON_JOINER, Icon } from '../../../shared/icon/icon';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';
import { mutationObserver } from '../../../shared/observers';
import { CfSkeletonElement, skeletonOf } from '../../../shared/skeleton';
import { SlotWatcher } from '../../../shared/slots';
import type { CardVariant } from '../../../shared/setting-types';
import { holdsControl, passToLink } from './card.link';

/**
 * A card groups the content about one subject inside a bounded surface. The heading, eyebrow, and meta line are
 * attributes. The body is the content between the tags.
 *
 * With `href`, the whole card is one link and its heading is the text of the link, so such a card needs a heading. A button or another link inside the
 * card keeps its own click. An `external` card opens a new tab, shows the external-site icon after its heading, and names that in hidden text. `cue` adds a
 * line with an arrow at the bottom.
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
 * @part link - The link of a card with an address. It covers the whole card.
 * @part meta - The line of supporting facts under the heading.
 * @part body - The body region.
 * @part cue - The text and arrow at the bottom of a link, hidden from assistive technology.
 * @part icon - The arrow icon of the cue, and the external-site icon of an external link.
 * @part footer - The footer region.
 */
@Component({
  tag: 'cf-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'card.css',
    'card.link.css',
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
  /** The address that a click anywhere on the card opens. The heading is the text of the link. */
  @Prop() href = '';
  /** The address is on another site: the link opens a new tab. */
  @Prop({ reflect: true }) external = false;
  /** The text at the bottom of a card with an address, before an arrow, such as "Read the guide". Without it no such line is shown. */
  @Prop() cue = '';

  private readonly slots = new SlotWatcher(() => this.host);
  private warned = false;
  // A control that comes or goes anywhere in the card changes which regions lie above the link.
  private readonly content = mutationObserver(() => {
    if (this.href) {
      forceUpdate(this.host);
    }
  });

  override connectedCallback(): void {
    super.connectedCallback();
    this.slots.connect();
    this.content.observe(this.host, { childList: true, subtree: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.slots.disconnect();
    this.content.disconnect();
  }

  componentDidRender(): void {
    if (this.href && !this.heading && !this.warned) {
      this.warned = true;
      console.warn('cf-card needs a heading when it has an href: it is the text of the link.', this.host);
    }
  }

  private readonly onClick = (event: MouseEvent): void => passToLink(event, this.host.shadowRoot?.querySelector<HTMLElement>('[part="link"]'));

  private regionClasses(name: string, slot = name): Record<string, boolean> {
    return { [`cf-card__${name}`]: true, 'cf-card__region--above': this.href !== '' && holdsControl(this.host, slot) };
  }

  // The card keeps its body in place while it is a skeleton, so a flag that cascades reaches the components inside it.
  override render(): VNode {
    return this.renderLoaded();
  }

  private renderLink(): VNode {
    return (
      <a
        part="link"
        class="cf-card__link"
        href={this.href}
        target={this.external ? NEW_TAB_TARGET : undefined}
        rel={this.external ? NEW_TAB_REL : undefined}
      >
        {this.heading}
        {this.external
          ? [ICON_JOINER, <Icon name={NEW_TAB_ICON} class="cf-card__new-tab-icon" />, <span class="cf-visually-hidden-text">{NEW_TAB_TEXT}</span>]
          : null}
      </a>
    );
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
            {this.href ? this.renderLink() : this.heading}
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

  private renderBody(): VNode | null {
    return this.slots.has() ? (
      <div part="body" class={{ ...this.regionClasses('body', ''), 'cf-card__body--text': this.slots.hasText() }}>
        <slot></slot>
      </div>
    ) : null;
  }

  private renderCue(): VNode | null {
    return this.href && this.cue ? (
      <span part="cue" class="cf-card__cue" aria-hidden="true">
        {this.cue}
        <Icon name="arrow-right" class="cf-card__cue-icon" />
      </span>
    ) : null;
  }

  override renderLoaded(): VNode {
    const classes = {
      'cf-card': true,
      [`cf-card--${this.variant}`]: this.variant !== 'outlined',
      'cf-card--horizontal': this.horizontal,
      'cf-card--link': this.href !== '',
    };
    return (
      <article part="base" class={classes} onClick={this.href ? this.onClick : undefined}>
        {this.slots.has('media') ? (
          <div part="media" class={this.regionClasses('media')}>
            <slot name="media"></slot>
          </div>
        ) : null}
        <div class="cf-card__content">
          {this.renderHeader()}
          {this.renderBody()}
          {this.renderCue()}
          {this.slots.has('footer') ? (
            <footer part="footer" class={this.regionClasses('footer')}>
              <slot name="footer"></slot>
            </footer>
          ) : null}
        </div>
      </article>
    );
  }
}
