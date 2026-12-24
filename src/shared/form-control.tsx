// Base class for a form control whose value is one text. It is in a file of its own because Stencil reads the settings
// of a base class only through an import, so a base class and its own base class cannot share a file.
import { Prop } from '@stencil/core';
import { CfField } from './field';
import type { NativeControl } from './field';
import { targetOf } from './event-target';

export type { NativeControl };

// A form control whose value is one text.
export abstract class CfFormControl extends CfField {
  /** The current value, sent with the form under the name. */
  @Prop({ mutable: true }) value = '';

  private defaultValue = '';

  connectedCallback(): void {
    this.defaultValue = this.host.getAttribute('value') ?? '';
  }

  // The value this control submits. A subclass with a checked state overrides it.
  override get formValue(): FormData | string | null {
    return this.value;
  }

  formResetCallback(): void {
    this.value = this.defaultValue;
  }

  formStateRestoreCallback(state: string | null): void {
    this.value = state ?? '';
  }

  // Enter submits the form, as it does in a native single-line input. A native input inside a shadow root does not
  // reach its host's form, so the host submits it.
  readonly submitOnEnter = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) {
      return;
    }
    event.preventDefault();
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  // Native input events cross the shadow boundary; change events do not, so the host fires its own.
  // The form value updates at once, so a form submitted in the same task sees the new value.
  readonly handleInput = (event: Event): void => {
    this.value = targetOf<NativeControl>(event, HTMLInputElement, HTMLTextAreaElement, HTMLSelectElement).value;
    this.internals.setFormValue(this.formValue);
  };

  readonly handleChange = (event: Event): void => {
    this.value = targetOf<NativeControl>(event, HTMLInputElement, HTMLTextAreaElement, HTMLSelectElement).value;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };
}
