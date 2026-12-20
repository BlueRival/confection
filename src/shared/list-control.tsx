// Base class for a form control whose value is a list of texts: each one is sent under the one name. It is in a file of
// its own because Stencil reads the settings of a base class only through an import (see form-control.tsx).
import { AttrDeserialize, Prop } from '@stencil/core';
import { CfField } from './field';
import { textOf } from './language/language';
import type { NativeControl } from './field';

export abstract class CfListControl extends CfField {
  /** The chosen values. The attribute is a comma-separated list. */
  @Prop({ mutable: true }) value: string[] = [];

  private defaultValue: string[] = [];

  // Reads the comma-separated attribute.
  @AttrDeserialize('value')
  parseValue(text: string | null): string[] {
    return text
      ? text
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean)
      : [];
  }

  connectedCallback(): void {
    this.defaultValue = [...(this.value ?? [])];
  }

  // Every value is submitted under the one name, as a row of native checkboxes with the same name would.
  override get formValue(): FormData | null {
    if (!this.name) {
      return null;
    }
    const data = new FormData();
    for (const v of this.value) {
      data.append(this.name, v);
    }
    return data;
  }

  formResetCallback(): void {
    this.value = [...this.defaultValue];
  }

  formStateRestoreCallback(state: FormData | string | null): void {
    this.value = state instanceof FormData ? state.getAll(this.name).filter((v): v is string => typeof v === 'string') : [];
  }

  // The native control is a row of checkboxes, so "required" means that at least one value is chosen.
  protected override copyValidity(control: NativeControl): void {
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (this.required && !this.value.length) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'selectAtLeastOne'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  // The form value updates at once, so a form submitted in the same task sees the new value.
  setValue(value: readonly string[]): void {
    this.value = [...value];
    this.internals.setFormValue(this.formValue);
  }
}
