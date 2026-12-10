// One link of a bx-link-list. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One link of a `bx-link-list`. It draws nothing itself: the list draws it.
 *
 * @slot - The link text.
 */
@Component({
  tag: 'bx-link-list-item',
  shadow: false,
})
export class BxLinkListItem {
  @Element() host!: HTMLElement;

  /** The address the link opens. */
  @Prop() href = '';
  /** One sentence under the link that says what the page offers. */
  @Prop() description = '';
  /** The address is on another site: the link opens a new tab. */
  @Prop({ reflect: true }) external = false;

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
