// One group of cards of a cf-section-landing-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * A set of cards under one heading, inside a `cf-section-landing-page`. The cards are `cf-section-landing-card` tags
 * between the tags. It draws nothing itself: the page draws the group.
 *
 * @slot - The cards, as `cf-section-landing-card` tags. The page draws them.
 */
@Component({
  tag: 'cf-section-landing-group',
  shadow: false,
})
export class CfSectionLandingGroup {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
