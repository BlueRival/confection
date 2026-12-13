// One notice of a cf-status-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One notice of a `cf-status-page`: an active incident or a planned maintenance. It draws nothing itself: the page draws
 * it in the section that its `kind` names. The `stage` is the word in the status pill, such as `Monitoring`. The `when`
 * is the start time of an incident, or the time window of a maintenance, and `datetime` is its machine readable form.
 *
 * @slot - The text of the notice: what is affected and what to expect.
 */
@Component({
  tag: 'cf-status-notice',
  shadow: false,
})
export class CfStatusNotice {
  @Element() host!: HTMLElement;

  /** The kind of notice: incident or maintenance. */
  @Prop() kind: '' | 'incident' | 'maintenance' = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** The word in the status of the notice, such as "Monitoring". */
  @Prop() stage = '';
  /** The start of an incident or the window of a maintenance, as the text to show. */
  @Prop() when = '';
  /** The date and time in a form a program can read. */
  @Prop() datetime = '';
  /** The address the link opens. */
  @Prop() href = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
