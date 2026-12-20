// Base class for a field that a person answers with one text or one choice, in one box. It adds the floating label: a
// label that rests inside the empty box and moves to the top of the box when the field has the focus or an answer. It is
// in a file of its own because Stencil reads the settings of a base class only through an import.
import { Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfFormControl } from './form-control';

export abstract class CfTextControl extends CfFormControl {
  /** Puts the label inside the box. It moves to the top of the box when the field has the focus or an answer. */
  @Prop() floatingLabel = false;

  // Whether the box has room for a label. A field whose box is too narrow for one overrides this.
  protected get hasRoomForLabel(): boolean {
    return true;
  }

  // Whether nothing else is in the box, so the label can rest there. A field that shows more than its value overrides this.
  protected get isEmpty(): boolean {
    return !this.value;
  }

  private get floats(): boolean {
    return this.floatingLabel && !this.hideLabel && Boolean(this.label) && this.hasRoomForLabel;
  }

  // The label, hint, and error above the box, without the label when it is inside the box.
  protected renderAbove(): (VNode | null)[] {
    return [this.floats ? null : this.renderLabel(), this.renderHint(), this.renderError()];
  }

  // The box, with the label inside it when the label floats.
  protected renderBox(box: VNode): VNode {
    if (!this.floats) {
      return box;
    }
    return (
      <div class={{ 'cf-floating-label': true, 'cf-floating-label--resting': this.isEmpty }}>
        {this.renderLabel()}
        {box}
      </div>
    );
  }
}
