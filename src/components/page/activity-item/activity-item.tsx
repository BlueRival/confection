// One entry in the history of a cf-detail-panel. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One entry in the history of a `cf-detail-panel`. It draws nothing itself: the panel draws it as a list item. The
 * `time` is when it happened, and the content between the tags says what happened. List the newest entry first.
 *
 * @slot - What happened, in 1 sentence.
 */
@Component({
  tag: 'cf-activity-item',
  shadow: false,
})
export class CfActivityItem {
  @Element() host!: HTMLElement;

  /** When the entry happened, as the text to show. */
  @Prop() time = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
