// Base class for every form control: everything but the value, which is the label, the hint, the error, and the tie to
// the form. BxFormControl (form-control.tsx) adds a value that is one text, which is what nearly every control has. A
// control whose value is something else, such as a list, extends BxField and declares its own value. BxField joins the host element to its form through ElementInternals, so the
// control submits, resets, disables, and validates like a native input. A subclass renders one native control with
// the id "control" and uses this class for everything that is shared. The subclass is the component: it sets
// `formAssociated: true` and `shadow: { delegatesFocus: true }`, and declares the host element and the internals
// (`@Element() host` and `@AttachInternals() internals`), which this class reads.
import { Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { FIELD_DRAWN } from './drawn';
import { Icon } from './icon/icon';

export type NativeControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

export abstract class BxField {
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
  /** Marks the field as one that must be answered. */
  @Prop({ reflect: true }) required = false;
  /** Blocks the field. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Adds "(optional)" to the label. */
  @Prop({ reflect: true }) optional = false;
  /** Hides the label visually. It stays available to screen readers. */
  @Prop() hideLabel = false;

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

  // Copies the native control's validity to the host. A consumer error message makes the control invalid.
  syncValidity(): void {
    const control = this.control;
    // The control of a page drawn on a server has no validity to copy.
    if (!control?.validity) return;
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
    return [this.hint ? 'hint' : '', this.shownError ? 'error' : ''].filter(Boolean).join(' ') || undefined;
  }

  // The label, hint, and error that sit above every control, in the form-field structure.
  renderLabel(tag: 'label' | 'legend' = 'label'): VNode {
    const optional = this.optional && !this.required ? [' ', <span class="bx-form-field__optional">(optional)</span>] : null;
    const classes = `bx-form-field__label${this.hideLabel ? ' bx-visually-hidden-text' : ''}`;
    return tag === 'legend'
      ? <legend class={classes}>{this.label}{optional}</legend>
      : <label class={classes} id="label" htmlFor="control">{this.label}{optional}</label>;
  }

  renderHint(): VNode | null {
    return this.hint ? <p class="bx-form-field__hint" id="hint">{this.hint}</p> : null;
  }

  // Chromium takes the role of paragraph away from a `p` that is a flex box. Without the role a screen reader leaves the error out when it reads the group.
  renderError(): VNode | null {
    return this.shownError ? (
      <p role="paragraph" class="bx-inline-validation-message" id="error">
        <Icon name="error" class="bx-inline-validation-message__icon" />
        <span class="bx-visually-hidden-text">Error: </span>{this.shownError}
      </p>
    ) : null;
  }
}
