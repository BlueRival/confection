// The messages of a conversation, with the newest one in sight.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { textOf } from '../../../shared/language/language';
import { mutationObserver, resizeObserver } from '../../../shared/observers';
import { isAtEnd, markRuns } from './chat.helpers';
import { CfInteractive } from '../../../shared/interactive';

/**
 * The messages of a conversation, oldest first: `cf-chat-message` elements between the tags. It stays at the newest message as
 * messages arrive and grow, until the user scrolls up. Then a button says that there are new ones. A screen reader reads
 * each new message once. Messages of one person that follow each other show the name and the picture once.
 *
 * It scrolls when it has a height. The field for a new message is not part of it.
 *
 * @slot - The messages: `cf-chat-message` elements. Another element between them, such as a divider with a date, starts a new group.
 * @part base - The box around the messages and the button.
 * @part messages - The list of messages, which scrolls.
 * @part newest - The button that goes to the newest message.
 */
@Component({
  tag: 'cf-chat',
  styleUrls: ['../../../shared/shadow-base.css', 'chat.css', 'chat.host.css'],
  shadow: true,
})
export class CfChat extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Who or what the conversation is with, for screen readers, such as "Conversation with Mara Lind". Without it, the text `conversation` of the language of the page: "Conversation" in English. */
  @Prop() label?: string;

  @State() hasNew = false;

  private messages: HTMLElement | undefined;
  private content: HTMLElement | undefined;
  private newest: Element | null = null;
  // Whether the user reads the newest message. Only the user ends this, by scrolling up: a message that arrives or grows moves the end away as well.
  private isAtNewest = true;
  private top = 0;
  private readonly sizes = resizeObserver(() => this.follow());
  // Not named "children": the component is the element itself, and that name would hide the children of the element.
  private readonly arrivals = mutationObserver(() => this.changed());
  // A second observer, because a second observe() on the same target replaces the options of the first.
  private readonly authors = mutationObserver(() => markRuns(this.host.children));

  connectedCallback(): void {
    markRuns(this.host.children);
    this.newest = this.host.lastElementChild;
    this.arrivals.observe(this.host, { childList: true });
    this.authors.observe(this.host, { attributes: true, attributeFilter: ['author', 'own'], subtree: true });
    this.watchSizes();
  }

  componentDidLoad(): void {
    this.watchSizes();
    this.follow();
  }

  disconnectedCallback(): void {
    this.arrivals.disconnect();
    this.authors.disconnect();
    this.sizes.disconnect();
  }

  // A message grows when its text or a picture arrives, and the list gets lower when a keyboard opens on a phone.
  private watchSizes(): void {
    if (this.messages && this.content) {
      this.sizes.observe(this.messages);
      this.sizes.observe(this.content);
    }
  }

  private follow(): void {
    if (this.isAtNewest && this.messages) {
      this.messages.scrollTop = this.messages.scrollHeight;
      this.top = this.messages.scrollTop;
    }
  }

  // The user's own message always comes in sight. One of somebody else does not take the user away from what they read.
  private changed(): void {
    markRuns(this.host.children);
    const last = this.host.lastElementChild;
    if (last === this.newest) {
      return;
    }
    this.newest = last;
    if (last?.hasAttribute('own')) {
      this.isAtNewest = true;
    }
    this.hasNew = !this.isAtNewest;
    this.follow();
  }

  private readonly handleScroll = (): void => {
    if (this.messages) {
      const { scrollTop } = this.messages;
      this.isAtNewest = isAtEnd(this.messages) || (this.isAtNewest && scrollTop >= this.top);
      this.top = scrollTop;
      this.hasNew = this.hasNew && !this.isAtNewest;
    }
  };

  // The button goes away, so the focus goes to the messages.
  private readonly handleNewest = (): void => {
    this.isAtNewest = true;
    this.hasNew = false;
    this.follow();
    this.messages?.focus();
  };

  render(): VNode {
    return (
      <div part="base" class="cf-chat">
        <div
          part="messages"
          class="cf-chat__messages"
          role="log"
          tabindex="0"
          aria-label={this.label || textOf(this.host, 'conversation')}
          onScroll={this.handleScroll}
          ref={(messages) => {
            this.messages = messages;
          }}
        >
          <div
            class="cf-chat__content"
            ref={(content) => {
              this.content = content;
            }}
          >
            <slot></slot>
          </div>
        </div>
        {this.hasNew ? (
          <cf-button part="newest" class="cf-chat__newest" variant="secondary" size="sm" iconStart="arrow-down" onClick={this.handleNewest}>
            {textOf(this.host, 'newMessages')}
          </cf-button>
        ) : null}
      </div>
    );
  }
}
