// One message of a cf-chat.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { SlotWatcher } from '../../../shared/slots';

/**
 * One message of a `cf-chat`, with who wrote it, when, and whether it was sent. The user's own messages are at the end of the
 * line, and those of others at the start.
 *
 * @slot - The message: text, a picture, a list, or code.
 * @slot avatar - The picture of the person: a `cf-avatar` with `decorative`, because the name is beside it.
 * @part base - The whole message.
 * @part avatar - The box around the picture of the person.
 * @part header - The line with the name and the time.
 * @part author - The name of the person.
 * @part time - When the message was written, a `time` element.
 * @part bubble - The box around the content.
 * @part writing - The dots of a message that is still being written.
 * @part state - The line that says that the message is on its way, or was not sent.
 * @part icon - The icon of a message that was not sent.
 * @part retry - The button that sends the message again.
 * @fires cf-retry - The user asks to send the message again, after `state` was failed.
 */
@Component({
  tag: 'cf-chat-message',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'chat-message.css', 'chat-message.host.css'],
  shadow: true,
})
export class CfChatMessage {
  @Element() host!: HTMLElement;

  /** The user asks to send the message again, after `state` was failed. */
  @Event({ eventName: 'cf-retry', bubbles: true, composed: true, cancelable: false }) cfRetry!: EventEmitter<void>;

  /** Who wrote the message. For the user's own, the text `you` of the language of the page is read when there is no name: "You" in English. */
  @Prop({ reflect: true }) author = '';
  /** The user wrote the message. */
  @Prop({ reflect: true }) own = false;
  /** When it was written, as the text to show, such as "9:42 AM". */
  @Prop() time = '';
  /** The same moment for a machine to read, such as "2026-10-30T09:42". */
  @Prop() datetime = '';
  /** What happens with the message: sent, sending, failed, or writing for one that its author is still writing. */
  @Prop({ reflect: true }) state: 'sent' | 'sending' | 'failed' | 'writing' = 'sent';
  /** The message follows one of the same person, so it shows no name and no picture. The chat sets it. */
  @Prop({ reflect: true }) continued = false;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private name(): string {
    return this.author || (this.own ? textOf(this.host, 'you') : '');
  }

  // The user knows their own name, and the name of a group is above its first message. A screen reader hears it each time.
  private renderHeader(): VNode {
    const hidden = this.continued ? 'cf-visually-hidden-text' : undefined;
    return (
      <div part="header" class={`cf-chat-message__header ${hidden ?? ''}`.trim()}>
        <span part="author" class={this.own ? 'cf-visually-hidden-text' : 'cf-chat-message__author'}>
          {this.name()}
        </span>{' '}
        {this.time ? (
          <time part="time" class="cf-chat-message__time" dateTime={this.datetime || undefined}>
            {this.time}
          </time>
        ) : null}
      </div>
    );
  }

  private renderWriting(): VNode {
    return (
      <span part="writing" class="cf-chat-message__writing">
        <span class="cf-visually-hidden-text">{textOf(this.host, 'messageWriting', { name: this.name() })}</span>
        <span class="cf-chat-message__dots" aria-hidden="true">
          <span class="cf-chat-message__dot"></span>
          <span class="cf-chat-message__dot"></span>
          <span class="cf-chat-message__dot"></span>
        </span>
      </span>
    );
  }

  private renderState(): VNode | null {
    if (this.state === 'sending') {
      return (
        <div part="state" class="cf-chat-message__state">
          {textOf(this.host, 'messageSending')}
        </div>
      );
    }
    if (this.state !== 'failed') {
      return null;
    }
    return (
      <div part="state" class="cf-chat-message__state cf-chat-message__state--failed">
        <Icon name="error" class="cf-chat-message__icon" />
        {textOf(this.host, 'messageFailed')}
        <cf-button part="retry" variant="tertiary" size="sm" onClick={() => this.cfRetry.emit()}>
          {textOf(this.host, 'tryAgain')}
        </cf-button>
      </div>
    );
  }

  render(): VNode {
    const isWriting = this.state === 'writing';
    return (
      <div
        part="base"
        class={{ 'cf-chat-message': true, 'cf-chat-message--own': this.own, 'cf-chat-message--continued': this.continued }}
        role="article"
        aria-label={[this.name(), this.time].filter(Boolean).join(' ') || undefined}
        aria-busy={isWriting ? 'true' : undefined}
      >
        {this.slots.has('avatar') ? (
          <div part="avatar" class="cf-chat-message__avatar">
            <slot name="avatar"></slot>
          </div>
        ) : null}
        <div class="cf-chat-message__body">
          {this.renderHeader()}
          <div
            part="bubble"
            class={{
              'cf-chat-message__bubble': true,
              'cf-chat-message__bubble--blocks': !this.slots.hasText(),
              'cf-chat-message__bubble--sending': this.state === 'sending',
            }}
          >
            <slot></slot>
            {isWriting ? this.renderWriting() : null}
          </div>
          {this.renderState()}
        </div>
      </div>
    );
  }
}
