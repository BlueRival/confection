// One step of a stepper. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One step of a `cf-stepper`. `label` is the name of the step. What stands between the tags is the content of the step: a
 * form, text, a table, anything. The stepper shows the content of the current step. A step without content only names a
 * place in the process, and its `href` makes it a link when it is completed or has errors.
 *
 * @slot - The content of the step.
 */
@Component({
  tag: 'cf-stepper-step',
  shadow: false,
})
export class CfStepperStep {
  @Element() host!: HTMLElement;

  /** The name of the step. */
  @Prop({ reflect: true }) label = '';
  /** The address the link opens. */
  @Prop({ reflect: true }) href = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
