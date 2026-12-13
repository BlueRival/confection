// One event of a cf-timeline. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';
import type { TimelineStatus } from './timeline.types';

/**
 * One event of a `cf-timeline`. It draws nothing itself: the timeline draws it.
 *
 * @slot - The detail of the event: what changed, who did it, or a link to more.
 */
@Component({
  tag: 'cf-timeline-event',
  shadow: false,
})
export class CfTimelineEvent {
  @Element() host!: HTMLElement;

  /** The text of the heading. It says what happened. */
  @Prop() heading = '';
  /** When it happened, as the text to show. */
  @Prop() time = '';
  /** The same moment for a machine to read, such as "2026-10-30" or "2026-10-30T09:42". */
  @Prop() datetime = '';
  /** The kind of event, which sets its mark: neutral, info, success, warning, error, or upcoming. */
  @Prop() status: TimelineStatus = 'neutral';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
