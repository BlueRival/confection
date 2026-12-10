// Implements components/sparkline/spec.md, spec version 0.1.0. Renders the css-elements sparkline classes inside its
// shadow root.
import { Component, Element } from '@stencil/core';
import { BxSparklineBase } from '../../../shared/sparkline/sparkline-base';

/**
 * A tiny line with no axes that shows a trend beside a number. Its size comes from its container: the height is
 * 1.5em of the text around it, and the width is 6em unless the container sets it.
 *
 * @part svg - The drawing.
 */
@Component({
  tag: 'bx-sparkline',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'sparkline.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'sparkline.host.css',
  ],
  shadow: true,
})
export class BxSparkline extends BxSparklineBase {
  @Element() host!: HTMLElement;
}
