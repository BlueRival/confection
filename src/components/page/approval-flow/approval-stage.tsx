// One stage of a cf-approval-flow. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One stage of a `cf-approval-flow`. It draws nothing itself: the flow draws it in the tracker, with the marker that
 * the state of the flow gives it. The flow has 4 stages in this order: Request, Review, Decision, and Notification.
 */
@Component({
  tag: 'cf-approval-stage',
  shadow: false,
})
export class CfApprovalStage {
  @Element() host!: HTMLElement;

  /** The name of the stage. */
  @Prop() name = '';
  /** A line of detail under the name of the stage. */
  @Prop() detail = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
