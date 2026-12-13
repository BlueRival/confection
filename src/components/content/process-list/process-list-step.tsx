// One step of a cf-process-list. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One step of a `cf-process-list`. It draws nothing itself: the list draws it.
 *
 * @slot - The detail of the step: what to do and what to expect.
 */
@Component({
  tag: 'cf-process-list-step',
  shadow: false,
})
export class CfProcessListStep {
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
