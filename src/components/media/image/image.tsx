// Implements components/image/spec.md, spec version 0.2.0. Renders the css-elements image inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';

const RATIOS = ['16x9', '4x3', '3x2', '1x1', '21x9'];

/**
 * An image sets a picture in a frame with a fixed aspect ratio, and an optional caption under it. The picture is the
 * content between the tags: an `img` or an inline `svg`. The alt text belongs to that picture, so the tag has no alt
 * attribute. An `svg` picture has `role="img"` and an `aria-label`.
 *
 * @slot - The picture: an `img` or an inline `svg`. It fills the frame.
 * @part base - The figure.
 * @part frame - The box that sets the aspect ratio, the corners, and the border.
 * @part caption - The line under the frame.
 */
@Component({
  tag: 'cf-image',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'image.css', 'image.host.css'],
  shadow: true,
})
export class CfImage {
  @Element() host!: HTMLElement;

  /** The shape of the frame, as width x height: 16x9, 4x3, 3x2, 1x1, or 21x9. */
  @Prop({ reflect: true }) ratio: '16x9' | '4x3' | '3x2' | '1x1' | '21x9' = '16x9';
  /** The corners of the frame: rounded or square. */
  @Prop({ reflect: true }) corners: 'rounded' | 'square' = 'rounded';
  /** Draws a border around the frame. */
  @Prop({ reflect: true }) framed = false;
  /** The line under the picture. */
  @Prop() caption = '';

  render() {
    const ratio = RATIOS.includes(this.ratio) ? this.ratio : '16x9';
    const classes = {
      'cf-image': true,
      [`cf-image--${ratio}`]: ratio !== '16x9',
      'cf-image--square': this.corners === 'square',
      'cf-image--framed': this.framed,
    };
    return (
      <figure part="base" class={classes}>
        <div part="frame" class="cf-image__frame">
          <slot></slot>
        </div>
        {this.caption ? (
          <figcaption part="caption" class="cf-image__caption">
            {this.caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }
}
