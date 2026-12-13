// Implements components/stepper/spec.md, spec version 0.2.0. One step of a stepper.
import { Component, Element, Prop, h } from '@stencil/core';

/**
 * One step of a stepper. The text between the tags is the name of the step. The `href` attribute makes the step a link
 * when it is completed or has errors. The stepper draws it, so this tag shows nothing by itself.
 *
 * @slot - The name of the step.
 */
@Component({
  tag: 'cf-stepper-step',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'stepper-step.host.css'],
  shadow: true,
})
export class CfStepperStep {
  @Element() host!: HTMLElement;

  /** The address the link opens. */
  @Prop({ reflect: true }) href = '';

  render() {
    return <slot></slot>;
  }
}
