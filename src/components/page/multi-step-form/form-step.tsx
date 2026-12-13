// One step of a bx-multi-step-form. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One step of a `bx-multi-step-form`. It holds the fields of the step between the tags and draws nothing itself: the form
 * draws the current step. A step asks 1 question or a few related questions, at most 5 fields. The `heading` is the
 * question or the short noun phrase that names the step.
 *
 * @slot - The fields of the step.
 */
@Component({
  tag: 'bx-form-step',
  shadow: false,
})
export class BxFormStep {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
