// A stepper: the steps of a process, where the user is, and the content of the current step.
import type { TextKey } from '../../../shared/language/english';
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { StepState, StepperStep } from './stepper.types';
import { ChildItems } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

const STATUS: Readonly<Record<StepState, TextKey>> = { done: 'completed', current: 'currentStep', upcoming: 'notStarted', error: 'hasErrors' };

// Whether a step holds content: an element, or text that is not only space.
const holdsContent = (step: Element): boolean => step.childElementCount > 0 || (step.textContent ?? '').trim() !== '';

/**
 * A stepper shows the steps of a process and where the user is. Each step is a `cf-stepper-step` between the tags, with its
 * name in `label`. The `current` attribute is the position of the current step: the steps before it are completed and the
 * steps after it have not started. The steps run across, or down with `vertical`.
 *
 * A step may hold content: the fields of a form, text, a table, anything. Then the stepper is a workflow. It shows the
 * content of the current step, under the steps when they run across and inside the step when they run down, with a
 * Continue and a Back button. Continue sends `cf-continue`, which the page cancels to stay on the step. A step that holds
 * a `cf-form` goes on only when that form finds nothing wrong. After the last step the stepper sends `cf-finish` and shows
 * the `done` slot. A completed step is a way back to it, until the steps are finished. Focus moves to the content of the new step. With `no-actions` the stepper draws no buttons, and the page
 * moves through the steps by setting `current`.
 *
 * Without content the stepper only shows the position, for a process whose steps are pages of their own: a completed step
 * with an `href` is a link back to it.
 *
 * @slot - The steps, as `cf-stepper-step` tags, in order.
 * @slot actions - More buttons beside Continue and Back, such as one that saves for later.
 * @slot done - What shows after the last step, such as a confirmation.
 * @fires cf-continue - The user chose Continue. Cancelable: the page checks the step and cancels the event to stay. The detail holds `step`, counted from 1.
 * @fires cf-step-change - The stepper moved to another step. The detail holds `step`, counted from 1.
 * @fires cf-finish - The user went on from the last step.
 * @part base - The ordered list, and the container that the narrow range responds to.
 * @part step - One step.
 * @part marker - The circle that shows the state of the step.
 * @part label - The name of the step.
 * @part link - The link or button inside the label of a completed step or a step with errors.
 * @part status - The word for the state of the step.
 * @part panel - The content of the current step with its buttons.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-stepper',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'stepper.css', 'stepper.host.css'],
  shadow: true,
})
export class CfStepper {
  @Element() host!: HTMLElement;

  /** The user chose Continue. Cancelable: the page checks the step and cancels the event to stay. The detail holds `step`, counted from 1. */
  @Event({ eventName: 'cf-continue', bubbles: true, composed: true, cancelable: true }) cfContinue!: EventEmitter<{ step: number }>;
  /** The stepper moved to another step. The detail holds `step`, counted from 1. */
  @Event({ eventName: 'cf-step-change', bubbles: true, composed: true, cancelable: false }) cfStepChange!: EventEmitter<{ step: number }>;
  /** The user went on from the last step. */
  @Event({ eventName: 'cf-finish', bubbles: true, composed: true, cancelable: false }) cfFinish!: EventEmitter<void>;

  /** The accessible name of the stepper. Without it, the text `progress` of the language of the page: "Progress" in English. */
  @Prop() label?: string;
  /** The position of the current step, counted from 1. One more than the number of steps means that all are completed. */
  @Prop({ reflect: true, mutable: true }) current = 1;
  /** The position of the step that has errors, counted from 1. 0 means no step has errors. */
  @Prop() errorStep = 0;
  /** Draws the steps one under the other, with the content of the current step inside it. */
  @Prop({ reflect: true }) vertical = false;
  /** Leaves out the links and buttons of the completed steps. */
  @Prop({ reflect: true }) noLinks = false;
  /** Draws no Continue and Back buttons. The page moves through the steps by setting `current`. */
  @Prop({ reflect: true }) noActions = false;
  /** The text of the button that goes back. Without it, the text `back` of the language of the page: "Back" in English. */
  @Prop() backLabel?: string;
  /** The text of the button that goes to the next step. Without it, the text `continue` of the language of the page: "Continue" in English. */
  @Prop() continueLabel?: string;
  /** The text of that button on the last step. Without it, the text `done` of the language of the page: "Done" in English. */
  @Prop() finishLabel?: string;
  /** Set this array of { label, href } instead of the child tags, for steps without content. */
  @Prop({ mutable: true }) steps: StepperStep[] = [];

  private readonly items = new ChildItems(() => this.host, 'cf-stepper-step', 'step');
  // True when a button of the stepper changed the step: focus moves to the new content once it is drawn. A step that the page sets moves no focus.
  private moved = false;
  // True while a step checks its answers, so pressing Continue twice does not skip a step.
  private isChecking = false;

  connectedCallback(): void {
    this.items.connect();
    this.host.addEventListener('submit', this.handleInnerSubmit);
  }

  disconnectedCallback(): void {
    this.items.disconnect();
    this.host.removeEventListener('submit', this.handleInnerSubmit);
  }

  componentDidRender(): void {
    if (this.moved) {
      this.moved = false;
      this.host.shadowRoot?.querySelector<HTMLElement>('.cf-stepper__panel')?.focus();
    }
  }

  // The steps: the `steps` property when it is set, otherwise the child tags.
  private levels(elements: readonly Element[]): readonly StepperStep[] {
    if (this.steps?.length) {
      return this.steps;
    }
    return elements.map((child) => ({ label: child.getAttribute('label') ?? '', href: child.getAttribute('href') ?? '' }));
  }

  private stateOf(n: number): StepState {
    if (n === this.errorStep) {
      return 'error';
    }
    if (n < this.current) {
      return 'done';
    }
    return n === this.current ? 'current' : 'upcoming';
  }

  private show(step: number): void {
    this.moved = true;
    this.current = step;
    this.cfStepChange.emit({ step });
  }

  // A step with a `form` of the library goes on only when that form finds nothing wrong.
  private async isStepFine(): Promise<boolean> {
    const form = this.items.elements[this.current - 1]?.querySelector('cf-form');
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

  private readonly goOn = async (): Promise<void> => {
    if (this.isChecking || !(await this.isStepFine()) || this.cfContinue.emit({ step: this.current }).defaultPrevented) {
      return;
    }
    const isLast = this.current >= this.items.elements.length;
    this.show(this.current + 1);
    if (isLast) {
      this.cfFinish.emit();
    }
  };

  // A form inside a step never goes to the server by itself: the browser would load the page again, and the answers would be lost. In the step
  // that shows it means Continue. A form in the content for the end belongs to the page.
  private readonly handleInnerSubmit = (event: Event): void => {
    const place = this.items.elements.findIndex((step) => event.composedPath().includes(step));
    if (place < 0 || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    if (place === this.current - 1 && !this.noActions) {
      void this.goOn();
    }
  };

  private marker(state: StepState, n: number): VNode | number {
    if (state === 'done') {
      return <Icon name="check" class="cf-stepper__marker-icon" />;
    }
    return state === 'error' ? <Icon name="error" class="cf-stepper__marker-icon" /> : n;
  }

  // The name of a step. A completed step, or one with errors, is a way back: a link to its page, or a button that shows its content.
  private renderLabel({ label, href }: StepperStep, n: number, hasContent: boolean): VNode | string {
    const state = this.stateOf(n);
    const isFinished = hasContent && this.current > this.items.elements.length;
    if (this.noLinks || isFinished || (state !== 'done' && state !== 'error')) {
      return label;
    }
    if (hasContent) {
      return (
        <button part="link" type="button" class="cf-stepper__link" onClick={() => this.show(n)}>
          {label}
        </button>
      );
    }
    return href ? (
      <a part="link" class="cf-stepper__link" href={href}>
        {label}
      </a>
    ) : (
      label
    );
  }

  private renderActions(count: number): VNode | null {
    if (this.noActions) {
      return null;
    }
    const last = this.finishLabel ?? textOf(this.host, 'done');
    return (
      <div class="cf-stepper__actions">
        <cf-button class="cf-stepper__continue" onClick={() => void this.goOn()}>
          {this.current >= count ? last : (this.continueLabel ?? textOf(this.host, 'continue'))}
        </cf-button>
        {this.current > 1 ? (
          <cf-button class="cf-stepper__back" variant="tertiary" iconStart="arrow-left" onClick={() => this.show(this.current - 1)}>
            {this.backLabel ?? textOf(this.host, 'back')}
          </cf-button>
        ) : null}
        <slot name="actions"></slot>
      </div>
    );
  }

  // The content of the current step with its buttons, or the content for the end.
  private renderPanel(levels: readonly StepperStep[]): VNode {
    const count = levels.length;
    if (this.current > count) {
      return (
        <div part="panel" class="cf-stepper__panel" tabindex={-1}>
          <slot name="done"></slot>
        </div>
      );
    }
    const place = textOf(this.host, 'namedStepOf', { label: textOf(this.host, 'step'), step: this.current, count });
    return (
      <div part="panel" class="cf-stepper__panel" role="group" tabindex={-1} aria-label={`${place}: ${levels[this.current - 1]?.label ?? ''}`}>
        <slot name={this.items.slotName(this.current - 1)}></slot>
        {this.renderActions(count)}
      </div>
    );
  }

  // One step. `panel` is the content of the current step, or null when no step holds content.
  private renderStep(step: StepperStep, n: number, panel: VNode | null): VNode {
    const state = this.stateOf(n);
    return (
      <li part="step" class={`cf-stepper__step cf-stepper__step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
        <span part="marker" class="cf-stepper__marker" aria-hidden="true">
          {this.marker(state, n)}
        </span>
        <span part="label" class="cf-stepper__label">
          {this.renderLabel(step, n, panel !== null)}
        </span>
        <span part="status" class="cf-stepper__status">
          {textOf(this.host, STATUS[state])}
        </span>
        {n === this.current && this.vertical ? panel : null}
      </li>
    );
  }

  render(): VNode {
    const elements = this.steps?.length ? [] : this.items.elements;
    const levels = this.levels(elements);
    const panel = elements.some(holdsContent) ? this.renderPanel(levels) : null;
    // Steps that run down hold the content inside the current step. The content for the end has no step, and stands under them.
    const isInside = this.vertical && this.current <= levels.length;
    return (
      <div class={{ 'cf-stepper__frame': true, 'cf-stepper__frame--vertical': this.vertical }}>
        <ol
          part="base"
          class={{ 'cf-stepper': true, 'cf-stepper--vertical': this.vertical }}
          aria-label={this.label || textOf(this.host, 'progress')}
        >
          {levels.map((step, i) => this.renderStep(step, i + 1, panel))}
        </ol>
        {isInside ? null : panel}
      </div>
    );
  }
}
