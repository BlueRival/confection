import { Component, Element, Prop, h } from '@stencil/core';
import { cssRatio } from '../../../shared/ratio';
import type { Ratio } from '../../../shared/ratio';

/**
 * A box that keeps its shape at every width, whatever is in it: a map, a frame from another site, a video, or a picture. The page does not move when the
 * content arrives, because the box has its height from the start. The content fills the box, also when it has a width and a height of its own.
 *
 * @slot - The content: one element. It fills the box.
 * @part base - The box.
 */
@Component({
  tag: 'cf-aspect-ratio',
  styleUrls: ['../../../shared/shadow-base.css', 'aspect-ratio.css', 'aspect-ratio.host.css'],
  shadow: true,
})
export class CfAspectRatio {
  @Element() host!: HTMLElement;

  /** The shape of the box, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2. */
  @Prop({ reflect: true }) ratio: Ratio = '16x9';
  /** What a picture or a video of another shape does: cover fills the box and cuts the edges, contain shows all of it and leaves room beside it. */
  @Prop({ reflect: true }) fit: 'cover' | 'contain' = 'cover';

  render() {
    return (
      <div
        part="base"
        class={{ 'cf-aspect-ratio': true, 'cf-aspect-ratio--contain': this.fit === 'contain' }}
        style={{ '--_ratio': cssRatio(this.ratio) }}
      >
        <slot></slot>
      </div>
    );
  }
}
