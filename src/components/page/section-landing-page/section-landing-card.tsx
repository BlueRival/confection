// One card of a bx-section-landing-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One page of the section, as a card of a `bx-section-landing-page`. It draws nothing itself: the page draws it. The
 * `heading` is the title of the linked page, the `href` is its address, the `description` is one sentence about it,
 * and the `meta` is the line at the bottom, such as the number of pages inside.
 */
@Component({
  tag: 'bx-section-landing-card',
  shadow: false,
})
export class BxSectionLandingCard {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** The address the link opens. */
  @Prop() href = '';
  /** A line at the end of the card, such as the number of pages inside. */
  @Prop() meta = '';
  /** One sentence about the linked page. */
  @Prop() description = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
