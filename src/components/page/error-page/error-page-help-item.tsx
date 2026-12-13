// One way to get help of a cf-error-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One way to get help on a `cf-error-page`. It draws nothing itself: the page draws it as a list item, with its icon
 * and its content. The content is text or a link.
 *
 * @slot - The way to get help: an address, a phone number, or the hours.
 */
@Component({
  tag: 'cf-error-page-help-item',
  shadow: false,
})
export class CfErrorPageHelpItem {
  @Element() host!: HTMLElement;

  /** The icon before the content of the item. */
  @Prop() iconName = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
