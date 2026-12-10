// One pair of a bx-key-value-list. It draws nothing itself.
import { Component, Element, Prop } from '@stencil/core';
import { redrawParent } from '../../../shared/slots';

/**
 * One pair of a `bx-key-value-list`. It draws nothing itself: the list draws it.
 *
 * @slot - The value. Text, a link, or other inline content.
 */
@Component({
  tag: 'bx-key-value-list-row',
  shadow: false,
})
export class BxKeyValueListRow {
  @Element() host!: HTMLElement;

  /** The label of the pair. The content of the tag is the value. */
  @Prop() label = '';

  componentDidRender(): void {
    redrawParent(this.host);
  }

  render(): null {
    return null;
  }
}
