// One record of a cf-list-and-detail. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One record of a `cf-list-and-detail`. It draws nothing itself: the layout draws it as an option of the list. The
 * `value` names the record, the `heading` is its title, and the `meta` is one line of facts. The content between the
 * tags goes at the end of the option, normally a status pill.
 *
 * @slot - The status of the record, as a status pill.
 */
@Component({
  tag: 'cf-list-and-detail-item',
  shadow: false,
})
export class CfListAndDetailItem {
  @Element() host!: HTMLElement;

  /** The value of the item, which the layout matches with the selected one. */
  @Prop() value = '';
  /** The text of the heading. */
  @Prop() heading = '';
  /** A line of facts under the title of the item. */
  @Prop() meta = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
