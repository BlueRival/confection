// A link goes to another place. The link text is the content between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { ICON_JOINER, Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { regionOf, skipTo } from '../../../shared/skip-link/skip-link';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';

const VARIANTS = ['default', 'standalone', 'subtle', 'on-brand', 'skip'];

/**
 * A link goes to another place. The link text is the content between the tags. The tag sits inside a sentence like
 * a native link. An `external` link opens a new tab, shows the external-site icon, and names that in hidden text.
 * An `arrow` adds a trailing arrow. Without `href`, the native `a` is not a link, so set `href` on every link.
 *
 * With `variant="skip"` it is the link that takes a keyboard user past the header and the menu. It is hidden until the Tab key reaches it. Place it first
 * in the page. Without `href` it goes to the `main` element, and without text it says "Skip to main content" in the language of the page. `cf-app-shell` and
 * the page layouts with a header bring this link themselves.
 *
 * @slot - The link text. It names the destination.
 * @part base - The native `a` element.
 * @part icon - The trailing arrow or external-site icon.
 * @part hidden-text - The visually hidden text "(opens in a new tab)".
 */
@Component({
  tag: 'cf-link',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/skip-link/skip-link.css',
    'link.css',
    'link.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class CfLink {
  @Element() host!: HTMLElement;

  /** The address the link goes to. */
  @Prop() href = '';
  /** How the link looks: default, standalone, subtle, on-brand, or skip. */
  @Prop({ reflect: true }) variant: 'default' | 'standalone' | 'subtle' | 'on-brand' | 'skip' = 'default';
  /** Opens the address in a new tab, shows the external-site icon, and names that in hidden text. */
  @Prop({ reflect: true }) external = false;
  /** Adds a trailing arrow. */
  @Prop({ reflect: true }) arrow = false;

  private trailingIcon() {
    if (this.external) {
      return [ICON_JOINER, <Icon name={NEW_TAB_ICON} class="cf-link__icon" />];
    }
    return this.arrow ? [ICON_JOINER, <Icon name="arrow-right" class="cf-link__icon" />] : null;
  }

  private readonly skip = (event: MouseEvent): void => skipTo(event, regionOf(this.href));

  private skipLink() {
    return (
      <a part="base" class="cf-skip-link" href={this.href || '#main'} onClick={this.skip}>
        <slot>{textOf(this.host, 'skipToContent')}</slot>
      </a>
    );
  }

  render() {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'default';
    if (variant === 'skip') {
      return this.skipLink();
    }
    const classes = {
      'cf-link': true,
      'cf-link--standalone': variant === 'standalone',
      'cf-link--on-brand': variant === 'on-brand',
      'cf-link--subtle': variant === 'subtle',
      'cf-link--external': this.external,
    };
    return (
      <a
        part="base"
        class={classes}
        href={this.href || undefined}
        target={this.external ? NEW_TAB_TARGET : undefined}
        rel={this.external ? NEW_TAB_REL : undefined}
      >
        <slot></slot>
        {this.trailingIcon()}
        {this.external ? (
          <span part="hidden-text" class="cf-visually-hidden-text">
            {NEW_TAB_TEXT}
          </span>
        ) : null}
      </a>
    );
  }
}
