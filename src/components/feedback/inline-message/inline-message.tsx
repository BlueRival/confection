// Implements components/inline-message/spec.md, spec version 0.2.0. Renders the css-elements inline message inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { CfInteractive } from '../../../shared/interactive';

// Each variant has a hidden prefix word and an icon of the same name.
const PREFIXES: Readonly<Record<string, string>> = { info: 'Information: ', success: 'Success: ', warning: 'Warning: ', error: 'Error: ' };
const ICONS: Readonly<Record<string, IconName>> = { info: 'info', success: 'success', warning: 'warning', error: 'error' };
const LIVE = ['status', 'alert'];

/**
 * An inline message states one short fact or result inside a card, a panel, or a table cell. The sentence is the
 * content between the tags. The optional action is a link: its text is `action` and its target is `action-href`. Set
 * `live` to `status`, or to `alert` for an error, when the message appears after the page has loaded. With `plain` it is a line
 * with no surface, as the fields draw their errors: give the tag an `id` and name it in the `aria-describedby` of the control.
 *
 * @slot - The sentence.
 * @part base - The message surface.
 * @part icon - The variant icon.
 * @part text - The sentence, with its hidden prefix.
 * @part prefix - The visually hidden word that names the variant.
 * @part action - The action link.
 */
@Component({
  tag: 'cf-inline-message',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'inline-message.css', 'inline-message.host.css'],
  shadow: true,
})
export class CfInlineMessage extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The kind of message: info, success, warning, or error. */
  @Prop({ reflect: true }) variant: 'info' | 'success' | 'warning' | 'error' = 'info';
  /** The text of the action link. */
  @Prop() action = '';
  /** The address of the action link. */
  @Prop() actionHref = '#';
  /** The live region role: `status`, or `alert` for an error. Set it when the message appears after the page has loaded. */
  @Prop({ reflect: true }) live: '' | 'status' | 'alert' = '';
  /** Draws the message as a line in the color of its kind, with no surface and no frame: the form of the error under a field. */
  @Prop({ reflect: true }) plain = false;

  render() {
    const variant = PREFIXES[this.variant] ? this.variant : 'info';
    return (
      <div
        part="base"
        class={{ 'cf-inline-message': true, [`cf-inline-message--${variant}`]: variant !== 'info', 'cf-inline-message--plain': this.plain }}
        role={LIVE.includes(this.live) ? this.live : undefined}
      >
        <Icon name={ICONS[variant] ?? 'info'} class="cf-inline-message__icon" />
        <span part="text" class="cf-inline-message__text">
          <span part="prefix" class="cf-visually-hidden-text">
            {PREFIXES[variant]}
          </span>
          <slot></slot>
        </span>
        {this.action ? (
          <a part="action" class="cf-inline-message__action" href={this.actionHref || '#'}>
            {this.action}
          </a>
        ) : null}
      </div>
    );
  }
}
