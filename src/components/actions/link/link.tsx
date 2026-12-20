// A link goes to another place. The link text is the content between the tags.
import { Component, Prop, h } from '@stencil/core';
import { ICON_JOINER, Icon } from '../../../shared/icon/icon';
import { NEW_TAB_ICON, NEW_TAB_REL, NEW_TAB_TARGET, NEW_TAB_TEXT } from '../../../shared/new-tab';

const VARIANTS = ['default', 'standalone', 'subtle', 'on-brand'];

/**
 * A link goes to another place. The link text is the content between the tags. The tag sits inside a sentence like
 * a native link. An `external` link opens a new tab, shows the external-site icon, and names that in hidden text.
 * An `arrow` adds a trailing arrow. Without `href`, the native `a` is not a link, so set `href` on every link.
 *
 * @slot - The link text. It names the destination.
 * @part base - The native `a` element.
 * @part icon - The trailing arrow or external-site icon.
 * @part hidden-text - The visually hidden text "(opens in a new tab)".
 */
@Component({
  tag: 'cf-link',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'link.css', 'link.host.css'],
  shadow: { delegatesFocus: true },
})
export class CfLink {
  /** The address the link goes to. */
  @Prop() href = '';
  /** How the link looks: default, standalone, subtle, or on-brand. */
  @Prop({ reflect: true }) variant: 'default' | 'standalone' | 'subtle' | 'on-brand' = 'default';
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

  render() {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'default';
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
