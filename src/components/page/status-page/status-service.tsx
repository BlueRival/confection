// One service of a bx-status-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One service of a `bx-status-page`. It draws nothing itself: the page draws it as a list item with a status pill, and
 * uses its state to compute the overall status. The state is `Operational`, `Degraded`, `Outage`, or `Maintenance`.
 */
@Component({
  tag: 'bx-status-service',
  shadow: false,
})
export class BxStatusService {
  @Element() host!: HTMLElement;

  /** The name of the service. */
  @Prop() name = '';
  /** A short description of the service. */
  @Prop() description = '';
  /** The state of the service: Operational, Degraded, Outage, or Maintenance. */
  @Prop() state: '' | 'Operational' | 'Degraded' | 'Outage' | 'Maintenance' = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
