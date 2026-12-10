// One option of a segmented control. It draws nothing itself.
import { Component, Prop, h } from '@stencil/core';

/**
 * One option of a `bx-segmented-control`. The text inside it is the label. It draws nothing itself: the segmented
 * control reads its `value`, `icon`, `disabled`, and text.
 *
 * @slot - The label text.
 */
@Component({
  tag: 'bx-segmented-control-option',
  styleUrls: ['segmented-control-option.host.css'],
  shadow: true,
})
export class BxSegmentedControlOption {
  /** The value of the option, which becomes the value of the control when chosen. */
  @Prop({ reflect: true }) value?: string;
  /** The icon to show. */
  @Prop({ reflect: true }) icon?: string;
  /** Turns the item off: it cannot be used and the keyboard skips it. */
  @Prop({ reflect: true }) disabled = false;

  render() {
    return <slot></slot>;
  }
}
