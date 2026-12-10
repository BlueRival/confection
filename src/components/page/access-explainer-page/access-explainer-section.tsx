// One section of a bx-access-explainer-page. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One section of a `bx-access-explainer-page`. It draws nothing itself: the page draws it with its heading. The
 * heading is the `heading` attribute, and the body is the content between the tags: a table, a list, notices, or text.
 * The body keeps to the reading measure. Set `wide` for a body that needs the full width of the column, such as a table.
 *
 * @slot - The body of the section.
 */
@Component({
  tag: 'bx-access-explainer-section',
  shadow: false,
})
export class BxAccessExplainerSection {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** Lets the section take the full width of the column, for a table. */
  @Prop({ reflect: true }) wide = false;

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
