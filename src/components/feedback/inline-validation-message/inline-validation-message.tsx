// Implements components/inline-validation-message/spec.md, spec version 0.2.0. Renders the css-elements inline validation message inside its shadow root.
import { Component, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';

const PREFIXES: Readonly<Record<string, string>> = { error: 'Error: ', success: 'Success: ' };

/**
 * An inline validation message states what is wrong with one answer and how to fix it, next to that answer. The
 * message is the content between the tags. Give the tag an `id` and name it in the `aria-describedby` of the control.
 *
 * @slot - The message: the problem and the fix, in one sentence.
 * @part base - The message line.
 * @part icon - The status icon.
 * @part prefix - The visually hidden word that names the type, "Error: " or "Success: ".
 * @part text - The message text, with its hidden prefix.
 */
@Component({
  tag: 'cf-inline-validation-message',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'inline-validation-message.css',
    'inline-validation-message.host.css',
  ],
  shadow: true,
})
export class CfInlineValidationMessage {
  /** The kind of message: error or success. */
  @Prop({ reflect: true }) variant: 'error' | 'success' = 'error';

  render() {
    const variant = this.variant === 'success' ? 'success' : 'error';
    return (
      <p
        part="base"
        role="paragraph"
        class={{ 'cf-inline-validation-message': true, 'cf-inline-validation-message--success': variant === 'success' }}
      >
        <Icon name={variant} class="cf-inline-validation-message__icon" />
        <span part="text">
          <span part="prefix" class="cf-visually-hidden-text">
            {PREFIXES[variant]}
          </span>
          <slot></slot>
        </span>
      </p>
    );
  }
}
