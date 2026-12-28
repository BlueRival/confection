// The place to sign. It draws one signer for each cf-signature-block-signer in it.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { dateText, timeText } from '../../../shared/language/formats';
import { languageOf, textOf } from '../../../shared/language/language';
import { ChildItems, itemText } from '../../../shared/slots';

/**
 * A signature block is the place where one or more people sign. Put a `cf-signature-block-signer` in it for each person. The people sign by hand on paper,
 * with their typed name, or by an approval online. The block keeps the closing, the signatures and the names together on one printed page.
 *
 * With `signing="typed"` or `signing="online"`, a signer with a `date` has signed, and one without a date has not yet. The block says so in the language of the page.
 *
 * @part base - The block.
 * @part closing - The closing words above the signatures.
 * @part signers - The list of the signers.
 * @part signer - One signer.
 * @part space - The room for the signature, with what stands in it.
 * @part icon - The icon of an approval online.
 * @part name - The name of a signer.
 */
@Component({
  tag: 'cf-signature-block',
  styleUrls: ['../../../shared/shadow-base.css', 'signature-block.css', 'signature-block.host.css'],
  shadow: true,
})
export class CfSignatureBlock {
  @Element() host!: HTMLElement;

  /** How the people sign: by hand on paper, with their typed name, or by an approval online. */
  @Prop({ reflect: true }) signing: 'hand' | 'typed' | 'online' = 'hand';
  /** The closing words of a letter, such as "Sincerely,". */
  @Prop({ reflect: true }) closing = '';
  /** Draws a line to sign on, and for a signature by hand a second one for the date. */
  @Prop({ reflect: true }) lines = false;

  private readonly items = new ChildItems(() => this.host, 'cf-signature-block-signer', 'signer');

  connectedCallback(): void {
    this.items.connect();
  }

  disconnectedCallback(): void {
    this.items.disconnect();
  }

  private dateOf(signer: Element): string {
    const [day, time] = itemText(signer, 'date').split('T');
    const language = languageOf(this.host);
    const date = dateText(language, day, 'long');
    return time === undefined ? date : textOf(this.host, 'dateAtTime', { date, time: timeText(language, time) });
  }

  private renderTyped(signer: Element): VNode {
    if (itemText(signer, 'date') === '') {
      return <span class="cf-signature-block__state">{textOf(this.host, 'notSignedYet')}</span>;
    }
    // The name follows below, so a screen reader hears it once.
    return (
      <span class="cf-signature-block__typed" aria-hidden="true">
        {itemText(signer, 'name')}
      </span>
    );
  }

  private renderOnline(signer: Element): VNode {
    const isDone = itemText(signer, 'date') !== '';
    return (
      <span class={{ 'cf-signature-block__state': true, 'cf-signature-block__state--done': isDone }}>
        <span class="cf-signature-block__icon">
          <Icon name={isDone ? 'check' : 'clock'} />
        </span>
        {textOf(this.host, isDone ? 'approvedOnline' : 'waitingForApproval')}
      </span>
    );
  }

  private renderSpace(signer: Element, index: number): VNode {
    const drawn = { typed: () => this.renderTyped(signer), online: () => this.renderOnline(signer) };
    const draw = this.signing === 'typed' || this.signing === 'online' ? drawn[this.signing] : undefined;
    return (
      <div class={`cf-signature-block__space cf-signature-block__space--${draw ? this.signing : 'hand'}`} part="space">
        {draw ? draw() : <slot name={this.items.slotName(index)}></slot>}
      </div>
    );
  }

  // On paper with lines the date has a line of its own. Everywhere else it is a text below the name, once there is one.
  private renderDate(signer: Element): VNode | null {
    const date = this.dateOf(signer);
    if (this.lines && this.signing !== 'typed' && this.signing !== 'online') {
      return (
        <div class="cf-signature-block__date">
          <div class="cf-signature-block__date-space">{date}</div>
          {textOf(this.host, 'date')}
        </div>
      );
    }
    const text = this.signing === 'online' ? date : textOf(this.host, 'signedOn', { date });
    return date === '' ? null : <p class="cf-signature-block__signed">{text}</p>;
  }

  private renderSigner(signer: Element, index: number): VNode {
    const [name, title, organization] = ['name', 'job-title', 'organization'].map((setting) => itemText(signer, setting));
    return (
      <li class="cf-signature-block__signer" part="signer">
        {this.renderSpace(signer, index)}
        <p class="cf-signature-block__name" part="name">
          {name}
        </p>
        {title && <p class="cf-signature-block__title">{title}</p>}
        {organization && <p class="cf-signature-block__organization">{organization}</p>}
        {this.renderDate(signer)}
      </li>
    );
  }

  render() {
    return (
      <div class={{ 'cf-signature-block': true, 'cf-signature-block--lines': this.lines }} part="base">
        {this.closing && (
          <p class="cf-signature-block__closing" part="closing">
            {this.closing}
          </p>
        )}
        <ul class="cf-signature-block__signers" role="list" part="signers">
          {this.items.elements.map((signer, index) => this.renderSigner(signer, index))}
        </ul>
      </div>
    );
  }
}
