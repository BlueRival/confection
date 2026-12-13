// Implements layouts/multi-step-form/spec.md, spec version 0.2.0. Renders the css-elements multi-step form inside its shadow root.
import { Component, Element, Event, Prop, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { ChildItems, itemText } from '../../../shared/slots';
import { callMethod, changedName, focusIn, submitsOnEnter } from './multi-step-form.helpers';
import type { FormView, StepError } from './multi-step-form.types';

/**
 * A multi-step form splits a long request into short steps with a visible position, a way back, and a final review. The
 * steps are `bx-form-step` tags between the tags, and each holds the fields of one step. The tag owns the position: it
 * shows the current step with its Back button, the step indicator, the progress bar, and the Continue button, and it
 * moves between the steps, the review page, and the saved page. The page keeps the answers and checks them: it listens
 * for `bx-continue`, shows errors with the `errors` property, and cancels the event to stay on the step. The review page
 * is a `bx-check-your-answers` in the `review` slot. The `view` says which page shows: `step`, `review`, `saved`, or
 * `done`.
 *
 * @slot - The steps, as `bx-form-step` tags. Only the current one shows, and the others keep their answers.
 * @slot review - The review page, a `bx-check-your-answers`, shown when `view` is `review`.
 * @slot saved - The text of the saved page: where the request is saved and who can open it.
 * @slot done - The page shown after the reader submits, such as a confirmation, when `view` is `done`.
 * @fires bx-continue - The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`.
 * @fires bx-save - The reader chose the save button. Cancelable. The detail holds `step`.
 * @fires bx-step-change - The tag moved to another step or page. The detail holds `step`, `view`, and `returning`.
 * @part page - The form page that holds the current step.
 */
@Component({
  tag: 'bx-multi-step-form',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'multi-step-form.css', '../form-page/form-page.css', 'multi-step-form.host.css'],
  shadow: true,
})
export class BxMultiStepForm {
  @Element() host!: HTMLElement;

  /** The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`. */
  @Event({ eventName: 'bx-continue', bubbles: true, composed: true, cancelable: true }) bxContinue!: EventEmitter<{ step: number }>;
  /** The reader chose the save button. Cancelable. The detail holds `step`. */
  @Event({ eventName: 'bx-save', bubbles: true, composed: true, cancelable: true }) bxSave!: EventEmitter<{ step: number }>;
  /** The tag moved to another step or page. The detail holds `step`, `view`, and `returning`. */
  @Event({ eventName: 'bx-step-change', bubbles: true, composed: true, cancelable: false }) bxStepChange!: EventEmitter<{ step: number; view: FormView; returning: boolean }>;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 1;
  /** The number of the current step, counted from 0. */
  @Prop({ reflect: true, mutable: true }) step = 0;
  /** The page shown: step, review, saved, or done. */
  @Prop({ reflect: true, mutable: true }) view: FormView = 'step';
  /** Marks a reader who came to change one answer, so the next step is the review. The reader came from a Change link: Continue and Back return to the review page. */
  @Prop({ reflect: true, mutable: true }) returning = false;
  /** The problems to show, as a list: `[{ href, message }]`, for the error summary. The page sets them. */
  @Prop({ mutable: true }) errors: StepError[] = [];
  /** The word before the position of the step, as in "Step 2 of 5". */
  @Prop() stepLabel = 'Step';
  /** The accessible name of the progress indicator. */
  @Prop() progressLabel = 'Progress';
  /** The text of the link that goes back. */
  @Prop() backLabel = 'Back';
  /** The text of the button that goes to the next step. */
  @Prop() continueLabel = 'Continue';
  /** The text of the button that saves for later. Without it no such button is shown. */
  @Prop() saveLabel = '';
  /** The text of the button on the saved page that returns to the form. */
  @Prop() resumeLabel = 'Continue';
  /** The heading of the saved page. */
  @Prop() savedHeading = 'Your request is saved';

  private readonly steps = new ChildItems(() => this.host, 'bx-form-step', 'step');
  private focusName = '';
  // True when the view or the step changed after the first draw: focus moves once the new page is drawn.
  private moved = false;

  connectedCallback(): void {
    this.steps.connect();
  }

  disconnectedCallback(): void {
    this.steps.disconnect();
  }

  @Watch('view')
  @Watch('step')
  positionChanged(): void {
    this.moved = true;
  }

  componentDidRender(): void {
    if (!this.moved) return;
    this.moved = false;
    void this.moveFocus();
  }

  // Shows another step or page. The reader's focus moves to the new heading, or to the field a Change link named.
  private show(view: FormView, step = this.step, focusName = ''): void {
    this.focusName = focusName;
    this.errors = [];
    this.view = view;
    this.step = step;
    this.bxStepChange.emit({ step, view, returning: this.returning });
  }

  private get stepCount(): number {
    return this.steps.elements.length;
  }

  private async moveFocus(): Promise<void> {
    const name = this.focusName;
    this.focusName = '';
    if (name) focusIn(this.steps.elements[this.step]?.querySelector(`[name="${name}"]`));
    else if (this.view === 'review') callMethod(this.host.querySelector('[slot="review"]'), 'focusHeading');
    else if (this.view === 'done') {
      const done = this.host.querySelector('[slot="done"]');
      focusIn(done?.shadowRoot?.querySelector('main') ?? done?.querySelector('h1'));
    } else {
      const page = this.host.shadowRoot?.querySelector('bx-form-page');
      if (page) await whenDrawn(page);
      callMethod(page, 'focusHeading');
    }
  }

  // The fields are the page's light DOM, so the browser does not join them to the form drawn here. Enter in a
  // single-line field submits it, as it would in a form that holds the field.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!submitsOnEnter(event)) return;
    this.host.shadowRoot?.querySelector('form')?.requestSubmit();
  };

  private readonly handleContinue = (event: Event): void => {
    event.preventDefault();
    const proceed = !this.bxContinue.emit({ step: this.step }).defaultPrevented;
    if (!proceed) return;
    if (this.returning || this.step >= this.stepCount - 1) {
      this.returning = false;
      this.show('review');
    } else {
      this.show('step', this.step + 1);
    }
  };

  private readonly handleBack = (): void => {
    if (this.view === 'review') this.show('step', this.stepCount - 1);
    else if (this.returning) {
      this.returning = false;
      this.show('review');
    } else this.show('step', Math.max(0, this.step - 1));
  };

  private readonly handleSave = (): void => {
    const proceed = !this.bxSave.emit({ step: this.step }).defaultPrevented;
    if (proceed) this.show('saved');
  };

  private readonly handleResume = (): void => {
    this.show('step');
  };

  // A Change link on the review page names a field. The step that holds it opens, and Continue returns to the review.
  private readonly handleChange = (event: Event): void => {
    const name = changedName(event);
    const index = this.steps.elements.findIndex((step) => step.querySelector(`[name="${name}"]`));
    if (index < 0) return;
    this.returning = true;
    this.show('step', index, name);
  };

  private renderStep(): VNode {
    const steps = this.steps.elements;
    const current = steps[this.step];
    const percent = this.returning ? 100 : Math.round((this.step / Math.max(1, steps.length)) * 100);
    return (
      <form noValidate onSubmit={this.handleContinue} onKeyDown={this.handleKeydown}>
        <bx-form-page part="page" eyebrow={`${this.stepLabel} ${this.step + 1} of ${steps.length}`} heading={current ? itemText(current, 'heading') : ''}
          heading-level={this.headingLevel}>
          {this.step > 0 || this.returning ? <bx-button slot="nav" class="bx-multi-step-form__back" variant="tertiary" iconStart="arrow-left" onClick={this.handleBack}>{this.backLabel}</bx-button> : null}
          <bx-error-summary slot="errors" errors={this.errors}></bx-error-summary>
          <bx-progress-bar slot="progress" size="sm" label={this.progressLabel} value={percent} valueText={`${percent} percent complete`}></bx-progress-bar>
          <slot name={this.steps.slotName(this.step)}></slot>
          <bx-button slot="actions" type="submit">{this.continueLabel}</bx-button>
          {this.saveLabel ? <bx-button slot="actions" variant="secondary" onClick={this.handleSave}>{this.saveLabel}</bx-button> : null}
        </bx-form-page>
      </form>
    );
  }

  private renderSaved(): VNode {
    return (
      <bx-form-page part="page" eyebrow={this.heading || undefined} heading={this.savedHeading} heading-level={this.headingLevel}>
        <div slot="status" role="status"><bx-success-callout><slot name="saved"></slot></bx-success-callout></div>
        <bx-button slot="actions" onClick={this.handleResume}>{this.resumeLabel}</bx-button>
      </bx-form-page>
    );
  }

  render(): VNode {
    if (this.view === 'review') return <slot name="review" onBx-back={this.handleBack} onBx-change={this.handleChange}></slot>;
    if (this.view === 'done') return <div class="bx-form-page"><div class="bx-form-page__body"><div class="bx-form-page__column"><slot name="done"></slot></div></div></div>;
    if (this.view === 'saved') return this.renderSaved();
    return this.renderStep();
  }
}
