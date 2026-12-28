// Implements layouts/check-your-answers/spec.md, spec version 0.2.0. Renders the css-elements check your answers page inside its shadow root.
import { Component, Element, Event, Method, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { SlotWatcher } from '../../../shared/slots';
import { targetChecked } from './check-your-answers.helpers';
import { ErrorSummary, focusSummary, goToField } from '../../../shared/error-summary/error-summary';
import type { SummaryError } from '../../../shared/error-summary/error-summary';
import { textOf } from '../../../shared/language/language';

/**
 * Check your answers shows every answer the reader gave, grouped in sections, with a way to change each one before the
 * reader submits. The sections are `cf-check-your-answers-section` tags between the tags, and each section holds
 * `cf-check-your-answers-row` tags. The tag draws the heading, the Back button, the declaration with its error, and the
 * Submit button. It owns the declaration: Submit without the box selected shows the error and fires nothing, and
 * `cf-submit` fires only when the reader may submit.
 *
 * @slot - The sections, as `cf-check-your-answers-section` tags.
 * @slot status - A message about the last action, such as a note on the answer the reader chose to change.
 * @fires cf-back - The reader chose Back.
 * @fires cf-change - The reader chose a Change or Add link. The detail holds `name` and `href` of the row.
 * @fires cf-submit - The reader chose Submit with the declaration selected, and the tag is not `busy`.
 * @part error-summary - The list of the problems.
 * @part icon - Each icon it shows.
 * @part page - The form page that holds the heading, the sections, and the actions.
 * @part content - The region of the sections and the declaration.
 * @part declaration - The box that holds the declaration checkbox.
 */
@Component({
  tag: 'cf-check-your-answers',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/error-summary/error-summary.css',
    'check-your-answers.css',
    '../multi-step-form/multi-step-form.css',
    'check-your-answers.host.css',
  ],
  shadow: true,
})
export class CfCheckYourAnswers {
  @Element() host!: HTMLElement;

  /** The reader chose Back. */
  @Event({ eventName: 'cf-back', bubbles: true, composed: true, cancelable: false }) cfBack!: EventEmitter<void>;
  /** The reader chose Submit with the declaration selected, and the tag is not `busy`. */
  @Event({ eventName: 'cf-submit', bubbles: true, composed: true, cancelable: false }) cfSubmit!: EventEmitter<void>;

  /** A short line above the heading that names the category. */
  @Prop() eyebrow = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** How much of the request is complete, as a percent from 0 to 100. A progress bar shows when it is above 0. */
  @Prop() progress = 0;
  /** The accessible name of the progress indicator. Without it, the text `progress` of the language of the page: "Progress" in English. */
  @Prop() progressLabel?: string;
  /** The text of the link that goes back. */
  @Prop() backLabel = '';
  /** The label of the declaration checkbox. Without it no declaration is shown. */
  @Prop() declarationLabel = '';
  /** The error shown when the request is submitted without the declaration. Without it, the text `confirmRequestError` of the language of the page: "Select the box to confirm your request" in English. */
  @Prop() declarationError?: string;
  /** The text of the button that submits the request. Without it, the text `submitRequest` of the language of the page: "Submit request" in English. */
  @Prop() submitLabel?: string;
  /** Shows the error of the declaration. */
  @Prop({ reflect: true, mutable: true }) showError = false;
  /** Whether the declaration is checked. */
  @Prop({ reflect: true, mutable: true }) declared = false;
  /** Shows that an action is running and blocks a second one. */
  @Prop({ reflect: true }) busy = false;

  private readonly slots = new SlotWatcher(() => this.host);
  // True when the list of problems was asked for and is not drawn yet.
  private focusWanted = false;

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  componentDidRender(): void {
    if (this.focusWanted) {
      this.focusWanted = false;
      focusSummary(this.host);
    }
  }

  private readonly pick = ({ href }: SummaryError): void => {
    const box = this.host.shadowRoot?.querySelector<HTMLElement>(href);
    if (box) {
      goToField(box);
    }
  };

  /** Moves focus to the heading, for a page that shows this one after another page. */
  @Method()
  async focusHeading(): Promise<void> {
    const page = this.host.shadowRoot?.querySelector('cf-form-page');
    if (!page) {
      return;
    }
    await whenDrawn(page);
    const focus = Reflect.get(page, 'focusHeading');
    if (typeof focus === 'function') {
      await focus.call(page);
    }
  }

  private readonly handleDeclare = (event: Event): void => {
    this.declared = targetChecked(event);
    if (this.declared) {
      this.showError = false;
    }
  };

  private readonly handleBack = (): void => {
    this.cfBack.emit();
  };

  // The form is drawn here, around the form page, so Submit and Enter submit it. Only a submit that may go on is passed to the page.
  private readonly handleSubmit = (event: Event): void => {
    event.preventDefault();
    if (this.busy) {
      return;
    }
    if (this.declarationLabel && !this.declared) {
      this.focusWanted = !this.showError;
      this.showError = true;
      focusSummary(this.host);
      return;
    }
    this.cfSubmit.emit();
  };

  private renderDeclaration(): VNode | null {
    if (!this.declarationLabel) {
      return null;
    }
    return (
      <div part="declaration" class="cf-check-your-answers__declaration">
        <cf-checkbox
          id="f-declaration"
          name="declaration"
          label={this.declarationLabel}
          error={this.showError ? (this.declarationError ?? textOf(this.host, 'confirmRequestError')) : ''}
          checked={this.declared}
          onChange={this.handleDeclare}
        ></cf-checkbox>
      </div>
    );
  }

  render(): VNode {
    const errors =
      this.showError && this.declarationLabel
        ? [{ href: '#f-declaration', message: this.declarationError ?? textOf(this.host, 'confirmRequestError') }]
        : [];
    return (
      <form noValidate onSubmit={this.handleSubmit}>
        <cf-form-page part="page" eyebrow={this.eyebrow || undefined} heading={this.heading} heading-level={this.headingLevel}>
          {this.backLabel ? (
            <cf-button slot="nav" class="cf-multi-step-form__back" variant="tertiary" iconStart="arrow-left" onClick={this.handleBack}>
              {this.backLabel}
            </cf-button>
          ) : null}
          {errors.length > 0 ? (
            <div slot="errors">
              <ErrorSummary heading={textOf(this.host, 'problem')} errors={errors} onPick={this.pick} />
            </div>
          ) : null}
          {this.progress > 0 ? (
            <cf-progress-bar
              slot="progress"
              size="sm"
              label={this.progressLabel ?? textOf(this.host, 'progress')}
              value={this.progress}
              valueText={textOf(this.host, 'percentDone', { percent: this.progress })}
            ></cf-progress-bar>
          ) : null}
          {this.slots.has('status') ? (
            <div slot="status">
              <slot name="status"></slot>
            </div>
          ) : null}
          <div part="content" class="cf-check-your-answers">
            <slot></slot>
            {this.renderDeclaration()}
          </div>
          <cf-button slot="actions" type="submit" loading={this.busy}>
            {this.submitLabel ?? textOf(this.host, 'submitRequest')}
          </cf-button>
        </cf-form-page>
      </form>
    );
  }
}
