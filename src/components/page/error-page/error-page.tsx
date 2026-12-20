// Implements layouts/error-page/spec.md, spec version 0.2.0. Renders the css-elements error page inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { ChildItems, SlotWatcher, itemText } from '../../../shared/slots';
import { helpIcon } from './error-page.helpers';
import { textOf } from '../../../shared/language/language';

/**
 * An error page tells the user what went wrong at the level of a whole page and where to go next. The code, the title,
 * the reference code, and the time are attributes. The explanation is the content between the tags. The button and the
 * link that lead on are the content of the `actions` slot. The help block is drawn from `help-heading`, `help-text`,
 * and the `cf-error-page-help-item` tags between the tags. The title is the `h1` of the page unless `heading-level`
 * says otherwise. The page does not draw the frame of the portal. Put it in a `cf-app-shell`.
 *
 * @slot - The explanation: what happened and what the user can do, in 1 to 3 sentences. Add the ways to get help as
 * `cf-error-page-help-item` tags.
 * @slot actions - The primary button and the tertiary link.
 * @part base - The page.
 * @part main - The region that holds the code, the title, the explanation, and the actions.
 * @part code - The short label above the title, such as "Error 404".
 * @part title - The heading element.
 * @part text - The explanation.
 * @part actions - The row of actions.
 * @part reference - The line that holds the reference code and the time.
 * @part reference-code - The reference code.
 * @part help - The help block.
 * @part help-title - The heading of the help block.
 * @part help-text - The line under the help heading.
 * @part help-list - The list of ways to get help.
 * @part help-item - One way to get help.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-error-page',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'error-page.css', 'error-page.host.css'],
  shadow: true,
})
export class CfErrorPage {
  @Element() host!: HTMLElement;

  /** A short line above the title, such as "Error 404". */
  @Prop() code = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** A reference the reader can quote, such as a request number. */
  @Prop() reference = '';
  /** The time of the failure, as the text to show. */
  @Prop() time = '';
  /** The heading of the help section. Without it, the text `getHelp` of the language of the page: "Get help" in English. */
  @Prop() helpHeading?: string;
  /** The paragraph under the heading of the help section. */
  @Prop() helpText = '';

  private readonly slots = new SlotWatcher(() => this.host);
  private readonly helpItems = new ChildItems(() => this.host, 'cf-error-page-help-item', 'help');

  connectedCallback(): void {
    this.slots.connect();
    this.helpItems.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
    this.helpItems.disconnect();
  }

  private renderReference(): VNode | null {
    if (!this.reference) {
      return null;
    }
    return (
      <p part="reference" class="cf-error-page__reference">
        <span>{textOf(this.host, 'referenceCode')}</span>{' '}
        <span part="reference-code" class="cf-error-page__reference-code">
          {this.reference}
        </span>
        {this.time ? [' ', <span>{textOf(this.host, 'atTime', { time: this.time })}</span>] : null}
      </p>
    );
  }

  private renderMain(): VNode {
    const Title = headingTag(this.headingLevel, 1);
    return (
      <div part="main" class="cf-error-page__main">
        {this.code ? (
          <p part="code" class="cf-error-page__code">
            {this.code}
          </p>
        ) : null}
        <Title part="title" class="cf-error-page__title" id="title">
          {this.heading}
        </Title>
        {this.slots.has() ? (
          <p part="text" class="cf-error-page__text">
            <slot></slot>
          </p>
        ) : null}
        {this.slots.has('actions') ? (
          <div part="actions" class="cf-error-page__actions">
            <slot name="actions"></slot>
          </div>
        ) : null}
        {this.renderReference()}
      </div>
    );
  }

  private renderHelp(items: Element[]): VNode | null {
    if (!(this.helpText || items.length)) {
      return null;
    }
    const HelpTitle = headingTag(Math.min(6, (Number(this.headingLevel) || 1) + 1), 2);
    return (
      <aside part="help" class="cf-error-page__help" aria-labelledby="help-title">
        <HelpTitle part="help-title" class="cf-error-page__help-title" id="help-title">
          {this.helpHeading ?? textOf(this.host, 'getHelp')}
        </HelpTitle>
        {this.helpText ? (
          <p part="help-text" class="cf-error-page__help-text">
            {this.helpText}
          </p>
        ) : null}
        <ul part="help-list" class="cf-error-page__help-list">
          {items.map((item, i) => (
            <li part="help-item" class="cf-error-page__help-item">
              <Icon name={helpIcon(itemText(item, 'icon-name'))} class="cf-error-page__help-icon" />
              <span class="cf-error-page__help-content">
                <slot name={this.helpItems.slotName(i)}></slot>
              </span>
            </li>
          ))}
        </ul>
      </aside>
    );
  }

  render(): VNode {
    return (
      <section part="base" class="cf-error-page" aria-labelledby="title">
        {this.renderMain()}
        {this.renderHelp(this.helpItems.elements)}
      </section>
    );
  }
}
