// Implements layouts/multi-step-form/spec.md, spec version 0.2.0. Renders the css-elements multi-step form inside its shadow root.
import { Component, Element, Event, Prop, Watch, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { ChildItems, itemText } from '../../../shared/slots';
import { callMethod, changedName, focusIn, submitsOnEnter } from './multi-step-form.helpers';
import { ErrorSummary, fieldAt, focusSummary, goToField } from '../../../shared/error-summary/error-summary';
import type { SummaryError } from '../../../shared/error-summary/error-summary';
import type { FormView, StepError } from './multi-step-form.types';
import { textOf } from '../../../shared/language/language';

/**
 * A multi-step form splits a long request into short steps with a visible position, a way back, and a final review. The
 * steps are `cf-form-step` tags between the tags, and each holds the fields of one step. The tag owns the position: it
 * shows the current step with its Back button, the step indicator, the progress bar, and the Continue button, and it
 * moves between the steps, the review page, and the saved page. The page keeps the answers and checks them: it listens
 * for `cf-continue`, shows errors with the `errors` property, and cancels the event to stay on the step. The review page
 * is the content of the `review` slot: the answers with a link to change each, and the button that submits. To open the
 * step of an answer from there, the page sets `step`, `returning` and `view`. The `view` says which page shows: `step`,
 * `review`, `saved`, or `done`.
 *
 * @slot - The steps, as `cf-form-step` tags. Only the current one shows, and the others keep their answers.
 * @slot review - The review page, shown when `view` is `review`: the answers, each with a link to change it, and the button that submits.
 * @slot saved - The text of the saved page: where the request is saved and who can open it.
 * @slot done - The page shown after the reader submits, such as a confirmation, when `view` is `done`.
 * @fires cf-continue - The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`.
 * @fires cf-save - The reader chose the save button. Cancelable. The detail holds `step`.
 * @fires cf-step-change - The tag moved to another step or page. The detail holds `step`, `view`, and `returning`.
 * @part error-summary - The list of the problems.
 * @part icon - Each icon it shows.
 * @part page - The form page that holds the current step.
 */
@Component({
  tag: 'cf-multi-step-form',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../../shared/error-summary/error-summary.css',
    'multi-step-form.css',
    '../form-page/form-page.css',
    'multi-step-form.host.css',
  ],
  shadow: true,
})
export class CfMultiStepForm {
  @Element() host!: HTMLElement;

  /** The reader chose Continue. Cancelable: the page checks the answers of the step and cancels the event to stay. The detail holds `step`. */
  @Event({ eventName: 'cf-continue', bubbles: true, composed: true, cancelable: true }) cfContinue!: EventEmitter<{ step: number }>;
  /** The reader chose the save button. Cancelable. The detail holds `step`. */
  @Event({ eventName: 'cf-save', bubbles: true, composed: true, cancelable: true }) cfSave!: EventEmitter<{ step: number }>;
  /** The tag moved to another step or page. The detail holds `step`, `view`, and `returning`. */
  @Event({ eventName: 'cf-step-change', bubbles: true, composed: true, cancelable: false }) cfStepChange!: EventEmitter<{
    step: number;
    view: FormView;
    returning: boolean;
  }>;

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
  /** The problems to show, as a list: `[{ href, message }]`, for the list of problems above the heading. The page sets them. A step with a `cf-form` in it needs none: that form checks the step. */
  @Prop({ mutable: true }) errors: StepError[] = [];
  /** The word before the position of the step, as in "Step 2 of 5". Without it, the text `step` of the language of the page: "Step" in English. */
  @Prop() stepLabel?: string;
  /** The accessible name of the progress indicator. Without it, the text `progress` of the language of the page: "Progress" in English. */
  @Prop() progressLabel?: string;
  /** The text of the link that goes back. Without it, the text `back` of the language of the page: "Back" in English. */
  @Prop() backLabel?: string;
  /** The text of the button that goes to the next step. Without it, the text `continue` of the language of the page: "Continue" in English. */
  @Prop() continueLabel?: string;
  /** The text of the button that saves for later. Without it no such button is shown. */
  @Prop() saveLabel = '';
  /** The text of the button on the saved page that returns to the form. Without it, the text `continue` of the language of the page: "Continue" in English. */
  @Prop() resumeLabel?: string;
  /** The heading of the saved page. Without it, the text `requestSaved` of the language of the page: "Your request is saved" in English. */
  @Prop() savedHeading?: string;

  private readonly steps = new ChildItems(() => this.host, 'cf-form-step', 'step');
  private focusName = '';
  // True when the view or the step changed after the first draw: focus moves once the new page is drawn.
  private moved = false;
  // True when the page gave problems: focus moves to their list once it is drawn.
  private listed = false;
  // True while a step checks its answers, so pressing Continue twice does not skip a step.
  private isChecking = false;

  connectedCallback(): void {
    this.steps.connect();
    this.host.addEventListener('submit', this.handleInnerSubmit);
  }

  disconnectedCallback(): void {
    this.steps.disconnect();
    this.host.removeEventListener('submit', this.handleInnerSubmit);
  }

  @Watch('view')
  @Watch('step')
  positionChanged(): void {
    this.moved = true;
  }

  @Watch('errors')
  errorsChanged(): void {
    this.listed = (this.errors ?? []).length > 0;
  }

  componentDidRender(): void {
    if (this.listed) {
      this.listed = false;
      focusSummary(this.host);
    }
    if (!this.moved) {
      return;
    }
    this.moved = false;
    void this.moveFocus();
  }

  // Shows another step or page. The reader's focus moves to the new heading, or to the field a Change link named.
  private show(view: FormView, step = this.step, focusName = ''): void {
    this.focusName = focusName;
    this.errors = [];
    this.view = view;
    this.step = step;
    this.cfStepChange.emit({ step, view, returning: this.returning });
  }

  private get stepCount(): number {
    return this.steps.elements.length;
  }

  private async moveFocus(): Promise<void> {
    const name = this.focusName;
    this.focusName = '';
    if (name) {
      focusIn(this.steps.elements[this.step]?.querySelector(`[name="${name}"]`));
    } else if (this.view === 'review') {
      callMethod(this.host.querySelector('[slot="review"]'), 'focusHeading');
    } else if (this.view === 'done') {
      const done = this.host.querySelector('[slot="done"]');
      focusIn(done?.shadowRoot?.querySelector('main') ?? done?.querySelector('h1'));
    } else {
      const page = this.host.shadowRoot?.querySelector('cf-form-page');
      if (page) {
        await whenDrawn(page);
      }
      callMethod(page, 'focusHeading');
    }
  }

  // The fields are the page's light DOM, so the browser does not join them to the form drawn here. Enter in a
  // single-line field submits it, as it would in a form that holds the field.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (!submitsOnEnter(event)) {
      return;
    }
    // A step may hold a form of its own, which the browser would send too.
    event.preventDefault();
    this.host.shadowRoot?.querySelector('form')?.requestSubmit();
  };

  // A form inside a step never goes to the server by itself: the browser would load the page again, and the answers would be lost. A second Enter can reach
  // a field of the step before, right after the step has changed. A form on the review page belongs to the page.
  private readonly handleInnerSubmit = (event: Event): void => {
    const place = this.steps.elements.findIndex((step) => event.composedPath().includes(step));
    if (place < 0 || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    if (this.view === 'step' && place === this.step) {
      this.host.shadowRoot?.querySelector('form')?.requestSubmit();
    }
  };

  private readonly pick = ({ href }: SummaryError): void => {
    const field = fieldAt(this.host, href);
    if (field) {
      goToField(field);
    }
  };

  // A step with a `form` of the library goes on only when that form finds nothing wrong.
  private readonly handleContinue = async (event: Event): Promise<void> => {
    event.preventDefault();
    if (!this.isChecking && (await this.isStepFine())) {
      this.goOn();
    }
  };

  private async isStepFine(): Promise<boolean> {
    const form = this.steps.elements[this.step]?.querySelector('cf-form');
    if (!form) {
      return true;
    }
    this.isChecking = true;
    try {
      return await form.validate();
    } finally {
      this.isChecking = false;
    }
  }

  private readonly goOn = (): void => {
    const proceed = !this.cfContinue.emit({ step: this.step }).defaultPrevented;
    if (!proceed) {
      return;
    }
    if (this.returning || this.step >= this.stepCount - 1) {
      this.returning = false;
      this.show('review');
    } else {
      this.show('step', this.step + 1);
    }
  };

  private readonly handleBack = (): void => {
    if (this.view === 'review') {
      this.show('step', this.stepCount - 1);
    } else if (this.returning) {
      this.returning = false;
      this.show('review');
    } else {
      this.show('step', Math.max(0, this.step - 1));
    }
  };

  private readonly handleSave = (): void => {
    const proceed = !this.cfSave.emit({ step: this.step }).defaultPrevented;
    if (proceed) {
      this.show('saved');
    }
  };

  private readonly handleResume = (): void => {
    this.show('step');
  };

  // A Change link on the review page names a field. The step that holds it opens, and Continue returns to the review.
  private readonly handleChange = (event: Event): void => {
    const name = changedName(event);
    const index = this.steps.elements.findIndex((step) => step.querySelector(`[name="${name}"]`));
    if (index < 0) {
      return;
    }
    this.returning = true;
    this.show('step', index, name);
  };

  private renderStep(): VNode {
    const steps = this.steps.elements;
    const current = steps[this.step];
    const percent = this.returning ? 100 : Math.round((this.step / Math.max(1, steps.length)) * 100);
    return (
      <form noValidate onSubmit={(event: Event) => void this.handleContinue(event)} onKeyDown={this.handleKeydown}>
        <cf-form-page
          part="page"
          eyebrow={textOf(this.host, 'namedStepOf', { label: this.stepLabel ?? textOf(this.host, 'step'), step: this.step + 1, count: steps.length })}
          heading={current ? itemText(current, 'heading') : ''}
          heading-level={this.headingLevel}
        >
          {this.step > 0 || this.returning ? (
            <cf-button slot="nav" class="cf-multi-step-form__back" variant="tertiary" iconStart="arrow-left" onClick={this.handleBack}>
              {this.backLabel ?? textOf(this.host, 'back')}
            </cf-button>
          ) : null}
          {(this.errors ?? []).length > 0 ? (
            <div slot="errors">
              <ErrorSummary heading={textOf(this.host, 'problem')} errors={this.errors} onPick={this.pick} />
            </div>
          ) : null}
          <cf-progress-bar
            slot="progress"
            size="sm"
            label={this.progressLabel ?? textOf(this.host, 'progress')}
            value={percent}
            valueText={textOf(this.host, 'percentDone', { percent })}
          ></cf-progress-bar>
          <slot name={this.steps.slotName(this.step)}></slot>
          <cf-button slot="actions" type="submit">
            {this.continueLabel ?? textOf(this.host, 'continue')}
          </cf-button>
          {this.saveLabel ? (
            <cf-button slot="actions" variant="secondary" onClick={this.handleSave}>
              {this.saveLabel}
            </cf-button>
          ) : null}
        </cf-form-page>
      </form>
    );
  }

  private renderSaved(): VNode {
    return (
      <cf-form-page
        part="page"
        eyebrow={this.heading || undefined}
        heading={this.savedHeading ?? textOf(this.host, 'requestSaved')}
        heading-level={this.headingLevel}
      >
        <div slot="status" role="status">
          <cf-callout variant="success">
            <slot name="saved"></slot>
          </cf-callout>
        </div>
        <cf-button slot="actions" onClick={this.handleResume}>
          {this.resumeLabel ?? textOf(this.host, 'continue')}
        </cf-button>
      </cf-form-page>
    );
  }

  render(): VNode {
    if (this.view === 'review') {
      return <slot name="review" onCf-back={this.handleBack} onCf-change={this.handleChange}></slot>;
    }
    if (this.view === 'done') {
      return (
        <div class="cf-form-page">
          <div class="cf-form-page__body">
            <div class="cf-form-page__column">
              <slot name="done"></slot>
            </div>
          </div>
        </div>
      );
    }
    if (this.view === 'saved') {
      return this.renderSaved();
    }
    return this.renderStep();
  }
}
