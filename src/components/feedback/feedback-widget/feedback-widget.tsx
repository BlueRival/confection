// Implements components/feedback-widget/spec.md, spec version 0.1.0. Renders the css-elements feedback widget, the
// button, and the textarea inside its shadow root. It is not a form: the consumer sends the feedback.
import { Component, Element, Method, Prop, State, forceUpdate, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

/**
 * Asks "Was this page helpful?" with Yes and No buttons, then collects an optional comment. It fires `cf-feedback` and
 * shows a thank-you message. It does not send anything itself.
 *
 * @fires cf-feedback - When the user sends feedback. `detail` is `{ helpful: boolean, comment: string }`.
 * @part container - The widget box.
 * @part question - The heading that names the group of buttons.
 * @part choice - The Yes and No buttons.
 * @part comment - The comment field.
 * @part send - The Send feedback button.
 * @part thanks - The thank-you message.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-feedback-widget',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../actions/button/button.css',
    'feedback-widget.css',
    'feedback-widget.host.css',
  ],
  shadow: true,
})
export class CfFeedbackWidget {
  @Element() host!: HTMLElement;

  /** The question the widget asks. Without it, the text `pageHelpful` of the language of the page: "Was this page helpful?" in English. */
  @Prop() question?: string;
  /** Which answers lead to a comment field: no, both, or none. */
  @Prop() commentOn: 'no' | 'both' | 'none' = 'no';
  /** The most characters the comment accepts. */
  @Prop() maxlength = 500;
  /** The step of the widget: initial, comment, or sent. */
  @Prop({ mutable: true, reflect: true }) state: 'initial' | 'comment' | 'sent' = 'initial';
  /** The answer that was chosen: yes or no. */
  @Prop({ mutable: true, reflect: true }) answer: '' | 'yes' | 'no' = '';

  @State() comment = '';
  /** When the user sends feedback. `detail` is `{ helpful: boolean, comment: string }`. */
  @Event({ eventName: 'cf-feedback', bubbles: true, composed: true, cancelable: false }) cfFeedback!: EventEmitter<{
    helpful: boolean;
    comment: string;
  }>;

  // What takes focus once the next drawing is done, so the order is explicit.
  private pendingFocus = '';

  /** Returns the widget to its first state, for a new page. */
  @Method()
  async reset(): Promise<void> {
    this.state = 'initial';
    this.answer = '';
    this.comment = '';
  }

  componentDidRender(): void {
    const selector = this.pendingFocus;
    this.pendingFocus = '';
    if (selector) {
      this.host.shadowRoot?.querySelector<HTMLElement>(selector)?.focus();
    }
  }

  private choose(answer: 'yes' | 'no'): void {
    const wantsComment = this.commentOn === 'both' || (this.commentOn === 'no' && answer === 'no');
    this.answer = answer;
    if (!wantsComment) {
      this.send(false);
      return;
    }
    this.state = 'comment';
    this.pendingFocus = 'cf-textarea';
    forceUpdate(this.host);
  }

  private send(withComment = true): void {
    this.state = 'sent';
    this.cfFeedback.emit({ helpful: this.answer === 'yes', comment: withComment ? this.comment.trim() : '' });
    this.pendingFocus = '.cf-feedback-widget__thanks';
    forceUpdate(this.host);
  }

  private renderChoice(answer: 'yes' | 'no', text: string) {
    const pressed = this.answer === answer;
    return (
      <button
        part="choice"
        type="button"
        class="cf-button cf-button--secondary cf-feedback-widget__choice"
        aria-pressed={pressed ? 'true' : 'false'}
        onClick={() => this.choose(answer)}
      >
        {pressed ? <Icon name="check" class="cf-button__icon" /> : null}
        <span>{text}</span>
      </button>
    );
  }

  private renderFollowUp() {
    const yes = this.answer === 'yes';
    return (
      <div class="cf-feedback-widget__follow-up">
        <cf-textarea
          part="comment"
          class="cf-feedback-widget__field"
          optional
          characterCount
          rows={4}
          maxlength={this.maxlength}
          label={textOf(this.host, yes ? 'whatHelped' : 'howImprove')}
          hint={textOf(this.host, 'privacyHint')}
          value={this.comment}
          onInput={(e: Event) => {
            this.comment = targetOf(e, HTMLInputElement).value;
          }}
        ></cf-textarea>
        <button part="send" type="button" class="cf-button cf-button--primary" onClick={() => this.send(true)}>
          {textOf(this.host, 'sendFeedback')}
        </button>
      </div>
    );
  }

  private renderGroup() {
    return [
      <fieldset class="cf-feedback-widget__group">
        <legend part="question" class="cf-feedback-widget__question">
          {this.question ?? textOf(this.host, 'pageHelpful')}
        </legend>
        <div class="cf-feedback-widget__choices">
          {this.renderChoice('yes', textOf(this.host, 'yes'))}
          {this.renderChoice('no', textOf(this.host, 'no'))}
        </div>
      </fieldset>,
      this.state === 'comment' ? this.renderFollowUp() : null,
    ];
  }

  render() {
    const sent = this.state === 'sent';
    return (
      <div part="container" class={{ 'cf-feedback-widget': true, 'cf-feedback-widget--sent': sent }}>
        {sent ? null : this.renderGroup()}
        <div role="status" class="cf-feedback-widget__status">
          {sent ? (
            <p part="thanks" class="cf-feedback-widget__thanks" tabindex="-1">
              <Icon name="success" class="cf-feedback-widget__thanks-icon" />
              <span>{textOf(this.host, 'thanksForFeedback')}</span>
            </p>
          ) : null}
        </div>
      </div>
    );
  }
}
