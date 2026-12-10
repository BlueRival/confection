// Base class for every form control. It joins the host element to its form through ElementInternals, so the
// control submits, resets, disables, and validates like a native input. A subclass renders one native control with
// the id "control" and uses this class for everything that is shared. The subclass is the component: it sets
// `formAssociated: true` and `shadow: { delegatesFocus: true }`, and declares the host element and the internals
// (`@Element() host` and `@AttachInternals() internals`), which this class reads.
import { Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from './icon';

export type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export abstract class BxFormControl {
  abstract host: HTMLElement;
  abstract internals: ElementInternals;

  /** The text of the label. */
  @Prop() label = '';
  /** Help text under the label. */
  @Prop() hint = '';
  /** States the problem and the fix. Makes the field invalid. */
  @Prop({ reflect: true }) error = '';
  /** The name the value is sent under with a form. */
  @Prop({ reflect: true }) name = '';
  /** The current value, sent with the form under the name. */
  @Prop({ mutable: true }) value = '';
  /** Marks the field as one that must be answered. */
  @Prop({ reflect: true }) required = false;
  /** Blocks the field. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Adds "(optional)" to the label. */
  @Prop({ reflect: true }) optional = false;
  /** Hides the label visually. It stays available to screen readers. */
  @Prop() hideLabel = false;

  private defaultValue = '';

  connectedCallback(): void {
    this.defaultValue = this.host.getAttribute('value') ?? '';
  }

  // The native control inside the shadow root.
  get control(): NativeControl | null {
    return this.host.shadowRoot?.querySelector<NativeControl>('#control') ?? null;
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }

  // The value this control submits. A subclass with a checked state overrides it.
  get formValue(): string | null {
    return this.value;
  }

  componentDidRender(): void {
    this.internals.setFormValue(this.formValue);
    this.syncValidity();
  }

  // Copies the native control's validity to the host. A consumer error message makes the control invalid.
  syncValidity(): void {
    const control = this.control;
    if (!control) return;
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (!control.validity.valid) {
      this.internals.setValidity(control.validity, control.validationMessage, control);
    } else {
      this.internals.setValidity({});
    }
  }

  formResetCallback(): void {
    this.value = this.defaultValue;
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  formStateRestoreCallback(state: string | null): void {
    this.value = state ?? '';
  }

  // Native input events cross the shadow boundary; change events do not, so the host fires its own.
  // The form value updates at once, so a form submitted in the same task sees the new value.
  readonly handleInput = (event: Event): void => {
    this.value = (event.target as NativeControl).value;
    this.internals.setFormValue(this.formValue);
  };

  readonly handleChange = (event: Event): void => {
    this.value = (event.target as NativeControl).value;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The error message the control shows: the error setting. A control that finds problems itself, such as the time
  // picker, overrides this. Every control sets aria-invalid, the error text, and aria-describedby from it.
  get shownError(): string {
    return this.error;
  }

  // Ids of the hint and error, for aria-describedby on the native control.
  get describedBy(): string | undefined {
    return [this.hint ? 'hint' : '', this.shownError ? 'error' : ''].filter(Boolean).join(' ') || undefined;
  }

  // The label, hint, and error that sit above every control, in the form-field structure.
  renderLabel(tag: 'label' | 'legend' = 'label'): VNode {
    const optional = this.optional && !this.required ? <span class="bx-form-field__optional">(optional)</span> : null;
    const classes = `bx-form-field__label${this.hideLabel ? ' bx-visually-hidden-text' : ''}`;
    return tag === 'legend'
      ? <legend class={classes}>{this.label}{optional}</legend>
      : <label class={classes} id="label" htmlFor="control">{this.label}{optional}</label>;
  }

  renderHint(): VNode | null {
    return this.hint ? <p class="bx-form-field__hint" id="hint">{this.hint}</p> : null;
  }

  renderError(): VNode | null {
    return this.shownError ? (
      <p class="bx-inline-validation-message" id="error">
        <Icon name="error" class="bx-inline-validation-message__icon" />
        <span class="bx-visually-hidden-text">Error: </span>{this.shownError}
      </p>
    ) : null;
  }
}
