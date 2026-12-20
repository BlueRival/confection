// The one main action of a page, always in reach in the bottom corner of the window.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';

/**
 * A raised button for the one main action of a page. It stays in the bottom corner of the window while the page scrolls, and it takes its own room at the
 * end of the page, so it never hides the last lines. Place it last in the page. It needs a `label`: the accessible name, and the text of the tooltip.
 * With `href` it is a link that looks the same.
 *
 * @fires click - Native click.
 * @part button - The native button or link.
 * @part icon - The icon.
 */
@Component({
  tag: 'cf-floating-action-button',
  styleUrls: ['../../../shared/shadow-base.css', '../button/button.css', 'floating-action-button.css', 'floating-action-button.host.css'],
  shadow: { delegatesFocus: true },
})
export class CfFloatingActionButton {
  @Element() host!: HTMLElement;

  /** The name of the icon to show. */
  @Prop() icon: IconName = 'plus';
  /** The accessible name of the button. It is also the text of the tooltip, or the text next to the icon when `extended` is set. */
  @Prop() label = '';
  /** Shows the label next to the icon. */
  @Prop({ reflect: true }) extended = false;
  /** Makes the button a link to this address. */
  @Prop() href?: string;

  private warned = false;

  componentWillRender(): void {
    if (this.label || this.warned) {
      return;
    }
    this.warned = true;
    console.warn('cf-floating-action-button needs a label: it is the accessible name of the button.', this.host);
  }

  private control() {
    const classes = {
      'cf-button': true,
      'cf-button--primary': true,
      'cf-floating-action-button': true,
      'cf-floating-action-button--extended': this.extended,
    };
    const name = this.extended ? undefined : this.label || undefined;
    const content = [<Icon name={this.icon} class="cf-floating-action-button__icon" />, this.extended ? <span>{this.label}</span> : null];
    if (this.href) {
      return (
        <a part="button" class={classes} href={this.href} aria-label={name}>
          {content}
        </a>
      );
    }
    return (
      <button part="button" class={classes} type="button" aria-label={name}>
        {content}
      </button>
    );
  }

  render() {
    if (this.extended) {
      return this.control();
    }
    return (
      <cf-tooltip text={this.label} placement="top" decorative>
        {this.control()}
      </cf-tooltip>
    );
  }
}
