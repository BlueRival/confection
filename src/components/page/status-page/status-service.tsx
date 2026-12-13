// One service of a cf-status-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One service of a `cf-status-page`. It draws nothing itself: the page draws it as a list item with a status pill, and
 * uses its state to compute the overall status. The state is `Operational`, `Degraded`, `Outage`, or `Maintenance`.
 */
@Component({
  tag: 'cf-status-service',
  shadow: false,
})
export class CfStatusService {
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
