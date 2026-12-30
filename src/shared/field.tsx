// Base class for every form control: everything but the value, which is the label, the hint, the error, and the tie to
// the form. CfFormControl (form-control.tsx) adds a value that is one text, which is what nearly every control has. A
// control whose value is something else, such as a list, extends CfField and declares its own value. CfField joins the host element to its form through ElementInternals, so the
// control submits, resets, disables, and validates like a native input. A subclass renders one native control with
// the id "control" and uses this class for everything that is shared. The subclass is the component: it sets
// `formAssociated: true` and `shadow: { delegatesFocus: true }`, and declares the host element and the internals
// (`@Element() host` and `@AttachInternals() internals`), which this class reads.
import { Event as StencilEvent, Listen, Method, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import type { FieldAnswer, FieldProblem } from './field.types';
import { FIELD_DRAWN } from './drawn';
import { fieldValue } from './event-target';
import { Icon } from './icon/icon';
import { CfInteractive } from './interactive';
import { textOf } from './language/language';

export type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export abstract class CfField extends CfInteractive {
  abstract internals: ElementInternals;

  /** The text of the label. */
  @Prop() label = '';
  /** Help text under the label. */
  @Prop() hint = '';
  /** States the problem and the fix. Makes the field invalid. */
  @Prop({ reflect: true }) error = '';
  /** The name the value is sent under with a form. */
  @Prop({ reflect: true }) name = '';
  /** Marks the field as one that must be answered. */
  @Prop({ reflect: true }) required = false;
  /** Blocks the field. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Adds "(optional)" to the label. */
  @Prop({ reflect: true }) optional = false;
  /** Hides the label visually. It stays available to screen readers. */
  @Prop() hideLabel = false;

  /** At every step of a change, such as each letter. `detail.value` is the answer so far. */
  @StencilEvent({ eventName: 'cf-input', bubbles: true, composed: true, cancelable: false }) cfInput!: EventEmitter<FieldAnswer>;
  /** When a change is finished: the user leaves a text field, or makes a choice. `detail.value` is the answer. */
  @StencilEvent({ eventName: 'cf-change', bubbles: true, composed: true, cancelable: false }) cfChange!: EventEmitter<FieldAnswer>;
  /** When a check finds the answer wrong or missing. `detail.message` says what is wrong. */
  @StencilEvent({ eventName: 'cf-invalid', bubbles: true, composed: true, cancelable: false }) cfInvalid!: EventEmitter<FieldProblem>;

  // The answer that the events carry. A field that is on or off, or whose answer has parts, overrides this.
  protected get answer(): FieldAnswer {
    return { value: fieldValue(this.host) };
  }

  @Listen('input')
  handleAnswering(event: Event): void {
    if (this.answers(event)) {
      this.cfInput.emit(this.answer);
    }
  }

  @Listen('change')
  handleAnswered(event: Event): void {
    if (this.answers(event)) {
      this.cfChange.emit(this.answer);
    }
  }

  @Listen('invalid')
  handleInvalid(event: Event): void {
    if (this.answers(event)) {
      this.cfInvalid.emit({ message: this.internals.validationMessage });
    }
  }

  // The native control inside the shadow root.
  get control(): NativeControl | null {
    return this.host.shadowRoot?.querySelector<NativeControl>('#control') ?? null;
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  // The value this control submits.
  abstract get formValue(): FormData | string | null;

  componentDidRender(): void {
    this.internals.setFormValue(this.formValue);
    this.syncValidity();
    this.host.dispatchEvent(new Event(FIELD_DRAWN, { bubbles: true }));
  }

  // Copies the validity of the native control to the host, once the control is drawn. A control whose validity has
  // its own rules overrides copyValidity; one with no native control, such as a pair of pickers, overrides this.
  syncValidity(): void {
    const control = this.control;
    if (control) {
      this.copyValidity(control);
    }
  }

  // A consumer error message makes the control invalid.
  protected copyValidity(control: NativeControl): void {
    // The control of a page drawn on a server has no validity to copy.
    if (!control.validity) {
      return;
    }
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (!control.validity.valid) {
      this.internals.setValidity(control.validity, control.validationMessage, control);
    } else {
      this.internals.setValidity({});
    }
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  // The error message the control shows: the error setting. A control that finds problems itself, such as the time
  // picker, overrides this. Every control sets aria-invalid, the error text, and aria-describedby from it.
  get shownError(): string {
    return this.error;
  }

  // Ids of the hint and error, for aria-describedby on the native control.
  get describedBy(): string | undefined {
    return [this.shownHint ? 'hint' : '', this.shownError ? 'error' : ''].filter(Boolean).join(' ') || undefined;
  }

  // What the field finds wrong with its answer. An answer that is missing is not part of it. A control that reads its text itself overrides this.
  get problem(): string {
    const validity = this.control?.validity;
    return validity && !validity.valid && !validity.valueMissing ? (this.control?.validationMessage ?? '') : '';
  }

  /** What is wrong with the answer, in words that state the fix. It is empty when nothing is wrong, and when there is no answer. It shows nothing and moves no focus. */
  @Method()
  async getProblem(): Promise<string> {
    return this.problem;
  }

  // The label and the hint as shown. A control whose default label or hint is in the language of the page names it here.
  protected get shownLabel(): string {
    return this.label;
  }

  protected get shownHint(): string {
    return this.hint;
  }

  // The label, hint, and error that sit above every control, in the form-field structure.
  renderLabel(tag: 'label' | 'legend' = 'label'): VNode {
    const optional = this.optional && !this.required ? [' ', <span class="cf-form-field__optional">{textOf(this.host, 'optionalMark')}</span>] : null;
    const classes = `cf-form-field__label${this.hideLabel ? ' cf-visually-hidden-text' : ''}`;
    return tag === 'legend' ? (
      <legend class={classes}>
        {this.shownLabel}
        {optional}
      </legend>
    ) : (
      <label class={classes} id="label" htmlFor="control">
        {this.shownLabel}
        {optional}
      </label>
    );
  }

  renderHint(): VNode | null {
    return this.shownHint ? (
      <p class="cf-form-field__hint" id="hint">
        {this.shownHint}
      </p>
    ) : null;
  }

  // Chromium takes the role of paragraph away from a `p` that is a flex box. Without the role a screen reader leaves the error out when it reads the group.
  renderError(): VNode | null {
    return this.shownError ? (
      <p role="paragraph" class="cf-inline-message cf-inline-message--error cf-inline-message--plain" id="error">
        <Icon name="error" class="cf-inline-message__icon" />
        <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
        {this.shownError}
      </p>
    ) : null;
  }
}
